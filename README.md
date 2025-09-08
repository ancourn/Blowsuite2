# WorkSuite - Enterprise Google Workspace Clone

A complete, production-ready Google Workspace alternative built with React, Node.js, and Supabase. Features multi-tenancy, custom domains, advanced admin controls, and enterprise-grade security.

## 🚀 Features

### Core Applications
- **📧 Email Client** - Full-featured email with threading, search, and organization
- **📝 Document Editor** - Real-time collaborative document editing with rich formatting
- **📊 Spreadsheets** - Advanced spreadsheet application with formulas and charts
- **💾 Cloud Storage** - File management with sharing and version control
- **📅 Calendar** - Event scheduling with meeting integration
- **📹 Video Conferencing** - Built-in video calling and screen sharing
- **👥 Admin Panel** - Comprehensive organization and user management

### Enterprise Features
- **🏢 Multi-tenancy** - Complete organization isolation
- **🌐 Custom Domains** - White-label with custom domain support
- **🔐 Advanced Security** - 2FA, SSO, role-based access control
- **📊 Analytics** - Detailed usage and performance metrics
- **🎨 Custom Branding** - Personalized themes and logos
- **💳 Billing Integration** - Stripe-powered subscription management
- **📋 Audit Logging** - Complete activity tracking
- **🔧 API Access** - RESTful APIs for integrations

## 🛠 Tech Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Lucide React** for icons
- **Context API** for state management

### Backend
- **Node.js** with Express
- **Supabase** for database and authentication
- **JWT** for session management
- **Nodemailer** for email delivery
- **Multer** for file uploads
- **Stripe** for billing (optional)

### Database
- **PostgreSQL** via Supabase
- **Row Level Security** for data isolation
- **Real-time subscriptions** for live updates

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Supabase account
- SMTP email service (Gmail, SendGrid, etc.)

### 1. Clone and Install
```bash
git clone <repository-url>
cd worksuite
npm install
```

### 2. Database Setup
1. Create a new Supabase project
2. Run the SQL schema from `server/database/schema.sql` in your Supabase SQL editor
3. Enable Row Level Security in your Supabase dashboard

### 3. Environment Configuration
```bash
cp .env.example .env
```

Fill in your environment variables:
- Supabase URL and keys
- SMTP email configuration
- JWT secret key
- Other service credentials

### 4. Start Development
```bash
# Start both frontend and backend
npm run dev:full

# Or start separately
npm run dev          # Frontend only
npm run dev:server   # Backend only
```

### 5. Create Super Admin
After starting the server, register the first user - they'll automatically become a super admin.

## 📁 Project Structure

```
worksuite/
├── src/
│   ├── components/
│   │   ├── Auth/           # Login, register, 2FA
│   │   ├── Apps/           # Core applications
│   │   ├── Admin/          # Admin panels
│   │   ├── SuperAdmin/     # Platform management
│   │   └── Common/         # Shared components
│   ├── contexts/           # React contexts
│   ├── services/           # API services
│   ├── types/              # TypeScript definitions
│   └── utils/              # Helper functions
├── server/
│   ├── database/           # SQL schemas
│   ├── middleware/         # Express middleware
│   ├── routes/             # API routes
│   └── index.js            # Server entry point
└── public/                 # Static assets
```

## 🔧 Configuration

### Custom Domains
1. Add domain in Admin Panel → Custom Domains
2. Configure DNS records as shown
3. Verify domain ownership
4. SSL certificates are automatically provisioned

### Email Configuration
Supports any SMTP provider:
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

### Branding Customization
Organizations can customize:
- Company name and logo
- Primary and secondary colors
- Favicon and branding assets
- Email templates

## 🔐 Security Features

### Authentication & Authorization
- JWT-based authentication
- Role-based access control (Super Admin, Org Admin, User)
- Two-factor authentication support
- Session management and timeout

### Data Security
- Row Level Security (RLS) in database
- Organization data isolation
- Encrypted file storage
- Audit logging for all actions

### Network Security
- Rate limiting on all endpoints
- CORS protection
- Helmet.js security headers
- Input validation and sanitization

## 📊 Admin Features

### Super Admin Dashboard
- Platform-wide analytics
- Organization management
- User oversight
- System health monitoring
- Billing and subscription management

### Organization Admin
- User management within organization
- Custom domain configuration
- Security policy settings
- Usage analytics
- Branding customization

## 🚀 Deployment

### Production Setup
1. Set up production database (Supabase Pro)
2. Configure production SMTP service
3. Set up file storage (Supabase Storage)
4. Configure custom domain DNS
5. Set up SSL certificates
6. Deploy to your preferred platform

### Environment Variables
Ensure all production environment variables are set:
- Database credentials
- JWT secrets (use strong, unique keys)
- SMTP configuration
- File storage settings
- Domain configuration

### Scaling Considerations
- Database connection pooling
- CDN for static assets
- Load balancing for multiple instances
- Redis for session storage (optional)
- Background job processing

## 🔌 API Documentation

### Authentication Endpoints
```
POST /api/auth/register    # User registration
POST /api/auth/login       # User login
GET  /api/auth/verify      # Token verification
POST /api/auth/logout      # User logout
POST /api/auth/reset       # Password reset
```

### Organization Management
```
GET  /api/organizations    # List organizations (super admin)
PUT  /api/organizations/:id # Update organization
POST /api/organizations    # Create organization
```

### User Management
```
GET  /api/users           # List users
POST /api/users           # Create user
PUT  /api/users/:id       # Update user
DELETE /api/users/:id     # Delete user
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

- Documentation: [docs.worksuite.com](https://docs.worksuite.com)
- Issues: GitHub Issues
- Email: support@worksuite.com
- Community: Discord Server

## 🗺 Roadmap

### Phase 1 (Current)
- ✅ Core applications (Email, Docs, Sheets, Drive, Calendar, Meet)
- ✅ Multi-tenancy and organization management
- ✅ Custom domains and branding
- ✅ Basic admin features

### Phase 2 (Next)
- 🔄 Real-time collaboration
- 🔄 Advanced video conferencing
- 🔄 Mobile applications
- 🔄 Advanced analytics and reporting

### Phase 3 (Future)
- 📋 Workflow automation
- 🔌 Third-party integrations
- 🤖 AI-powered features
- 📱 Mobile-first design

---

Built with ❤️ for the open-source community. Transform your organization's productivity with WorkSuite!