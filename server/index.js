const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { createClient } = require('@supabase/supabase-js');
const nodemailer = require('nodemailer');
const multer = require('multer');
const { v4: uuidv4 } = require('uuid');
const { RateLimiterMemory } = require('rate-limiter-flexible');

const app = express();
const PORT = process.env.PORT || 3001;

// Initialize Supabase
const supabase = createClient(
  process.env.SUPABASE_URL || 'your-supabase-url',
  process.env.SUPABASE_SERVICE_KEY || 'your-supabase-service-key'
);

// Rate limiting
const rateLimiter = new RateLimiterMemory({
  keyGenerator: (req) => req.ip,
  points: 100, // Number of requests
  duration: 60, // Per 60 seconds
});

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Rate limiting middleware
app.use(async (req, res, next) => {
  try {
    await rateLimiter.consume(req.ip);
    next();
  } catch (rejRes) {
    res.status(429).json({ message: 'Too many requests' });
  }
});

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key';

// Email configuration
const emailTransporter = nodemailer.createTransporter({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// File upload configuration
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
});

// Authentication middleware
const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const { data: user } = await supabase
      .from('users')
      .select('*, organizations(*)')
      .eq('id', decoded.userId)
      .single();

    if (!user) {
      return res.status(401).json({ message: 'Invalid token' });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(403).json({ message: 'Invalid token' });
  }
};

// Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Authentication routes
app.post('/api/auth/register', async (req, res) => {
  try {
    const { email, password, firstName, lastName, organizationName, domain } = req.body;

    // Check if user already exists
    const { data: existingUser } = await supabase
      .from('users')
      .select('id')
      .eq('email', email)
      .single();

    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Check if domain is available
    const { data: existingOrg } = await supabase
      .from('organizations')
      .select('id')
      .eq('domain', domain)
      .single();

    if (existingOrg) {
      return res.status(400).json({ message: 'Domain already taken' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create organization
    const { data: organization, error: orgError } = await supabase
      .from('organizations')
      .insert({
        id: uuidv4(),
        name: organizationName,
        domain: domain,
        plan: 'starter',
        maxUsers: 10,
        currentUsers: 1,
        storageLimit: 10737418240, // 10GB in bytes
        storageUsed: 0,
        isActive: true,
        settings: {
          allowExternalSharing: true,
          requireTwoFactor: false,
          sessionTimeout: 3600,
          passwordPolicy: {
            minLength: 8,
            requireUppercase: true,
            requireLowercase: true,
            requireNumbers: true,
            requireSymbols: false,
            maxAge: 90
          },
          ssoEnabled: false,
          customBranding: {
            primaryColor: '#1a73e8',
            secondaryColor: '#34a853',
            companyName: organizationName
          }
        }
      })
      .select()
      .single();

    if (orgError) {
      return res.status(500).json({ message: 'Failed to create organization' });
    }

    // Create user
    const { data: user, error: userError } = await supabase
      .from('users')
      .insert({
        id: uuidv4(),
        email,
        password: hashedPassword,
        firstName,
        lastName,
        role: 'org_admin',
        organizationId: organization.id,
        isActive: true
      })
      .select()
      .single();

    if (userError) {
      return res.status(500).json({ message: 'Failed to create user' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user.id, organizationId: organization.id },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Send welcome email
    try {
      await emailTransporter.sendMail({
        from: process.env.FROM_EMAIL,
        to: email,
        subject: 'Welcome to WorkSuite!',
        html: `
          <h1>Welcome to WorkSuite, ${firstName}!</h1>
          <p>Your workspace has been created successfully.</p>
          <p>You can access it at: <a href="https://${domain}.worksuite.com">https://${domain}.worksuite.com</a></p>
        `
      });
    } catch (emailError) {
      console.error('Failed to send welcome email:', emailError);
    }

    res.status(201).json({
      token,
      user: { ...user, password: undefined },
      organization
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user with organization
    const { data: user, error } = await supabase
      .from('users')
      .select('*, organizations(*)')
      .eq('email', email)
      .eq('isActive', true)
      .single();

    if (error || !user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Update last login
    await supabase
      .from('users')
      .update({ lastLogin: new Date().toISOString() })
      .eq('id', user.id);

    // Generate JWT token
    const token = jwt.sign(
      { userId: user.id, organizationId: user.organizationId },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      token,
      user: { ...user, password: undefined },
      organization: user.organizations
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

app.get('/api/auth/verify', authenticateToken, (req, res) => {
  res.json({
    user: { ...req.user, password: undefined },
    organization: req.user.organizations
  });
});

app.post('/api/auth/logout', authenticateToken, (req, res) => {
  // In a real implementation, you might want to blacklist the token
  res.json({ message: 'Logged out successfully' });
});

// Organization management routes
app.get('/api/organizations', authenticateToken, async (req, res) => {
  try {
    if (req.user.role !== 'super_admin') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const { data: organizations, error } = await supabase
      .from('organizations')
      .select('*, users(count)')
      .order('createdAt', { ascending: false });

    if (error) {
      return res.status(500).json({ message: 'Failed to fetch organizations' });
    }

    res.json(organizations);
  } catch (error) {
    console.error('Organizations fetch error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

app.put('/api/organizations/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    // Check permissions
    if (req.user.role !== 'super_admin' && req.user.organizationId !== id) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const { data: organization, error } = await supabase
      .from('organizations')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      return res.status(500).json({ message: 'Failed to update organization' });
    }

    res.json(organization);
  } catch (error) {
    console.error('Organization update error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// User management routes
app.get('/api/users', authenticateToken, async (req, res) => {
  try {
    let query = supabase.from('users').select('*');

    if (req.user.role === 'super_admin') {
      // Super admin can see all users
    } else if (req.user.role === 'org_admin') {
      // Org admin can only see users in their organization
      query = query.eq('organizationId', req.user.organizationId);
    } else {
      return res.status(403).json({ message: 'Access denied' });
    }

    const { data: users, error } = await query.order('createdAt', { ascending: false });

    if (error) {
      return res.status(500).json({ message: 'Failed to fetch users' });
    }

    // Remove passwords from response
    const sanitizedUsers = users.map(user => ({ ...user, password: undefined }));

    res.json(sanitizedUsers);
  } catch (error) {
    console.error('Users fetch error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// File upload routes
app.post('/api/files/upload', authenticateToken, upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const fileId = uuidv4();
    const fileName = `${req.user.organizationId}/${fileId}-${req.file.originalname}`;

    // Upload to Supabase Storage
    const { data, error } = await supabase.storage
      .from('files')
      .upload(fileName, req.file.buffer, {
        contentType: req.file.mimetype,
      });

    if (error) {
      return res.status(500).json({ message: 'Failed to upload file' });
    }

    // Save file metadata to database
    const { data: fileRecord, error: dbError } = await supabase
      .from('files')
      .insert({
        id: fileId,
        name: req.file.originalname,
        type: 'file',
        size: req.file.size,
        mimeType: req.file.mimetype,
        url: data.path,
        ownerId: req.user.id,
        organizationId: req.user.organizationId,
        permissions: [{ userId: req.user.id, permission: 'owner' }]
      })
      .select()
      .single();

    if (dbError) {
      return res.status(500).json({ message: 'Failed to save file metadata' });
    }

    res.json(fileRecord);
  } catch (error) {
    console.error('File upload error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Email routes
app.post('/api/emails/send', authenticateToken, async (req, res) => {
  try {
    const { to, cc, bcc, subject, body, isHtml } = req.body;

    // Save email to database
    const { data: email, error } = await supabase
      .from('emails')
      .insert({
        id: uuidv4(),
        from: req.user.email,
        to,
        cc,
        bcc,
        subject,
        body,
        isHtml,
        folderId: 'sent',
        isRead: true,
        organizationId: req.user.organizationId,
        userId: req.user.id
      })
      .select()
      .single();

    if (error) {
      return res.status(500).json({ message: 'Failed to save email' });
    }

    // Send email via SMTP
    try {
      await emailTransporter.sendMail({
        from: req.user.email,
        to: to.join(', '),
        cc: cc?.join(', '),
        bcc: bcc?.join(', '),
        subject,
        [isHtml ? 'html' : 'text']: body
      });
    } catch (emailError) {
      console.error('Failed to send email:', emailError);
      // Email saved but not sent - you might want to queue for retry
    }

    res.json(email);
  } catch (error) {
    console.error('Email send error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Calendar routes
app.post('/api/calendar/events', authenticateToken, async (req, res) => {
  try {
    const eventData = {
      ...req.body,
      id: uuidv4(),
      organizerId: req.user.id,
      organizationId: req.user.organizationId
    };

    const { data: event, error } = await supabase
      .from('calendar_events')
      .insert(eventData)
      .select()
      .single();

    if (error) {
      return res.status(500).json({ message: 'Failed to create event' });
    }

    res.json(event);
  } catch (error) {
    console.error('Event creation error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Analytics routes
app.get('/api/analytics/dashboard', authenticateToken, async (req, res) => {
  try {
    // Get organization stats
    const { data: users } = await supabase
      .from('users')
      .select('id')
      .eq('organizationId', req.user.organizationId);

    const { data: files } = await supabase
      .from('files')
      .select('size')
      .eq('organizationId', req.user.organizationId);

    const totalStorage = files?.reduce((sum, file) => sum + (file.size || 0), 0) || 0;

    res.json({
      totalUsers: users?.length || 0,
      totalFiles: files?.length || 0,
      storageUsed: totalStorage,
      // Add more analytics as needed
    });
  } catch (error) {
    console.error('Analytics error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Unhandled error:', error);
  res.status(500).json({ message: 'Internal server error' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});