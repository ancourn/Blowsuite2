const express = require('express');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const { authenticateToken } = require('../middleware/auth');
const { validate } = require('../middleware/validation');
const { body } = require('express-validator');
const { supabase } = require('../config/database');

const router = express.Router();

// Get subscription
router.get('/subscription', authenticateToken, async (req, res) => {
  try {
    const { data: subscription, error } = await supabase
      .from('subscriptions')
      .select('*')
      .eq('organization_id', req.user.organizationId)
      .single();

    if (error && error.code !== 'PGRST116') {
      return res.status(500).json({ message: 'Failed to fetch subscription' });
    }

    res.json(subscription);
  } catch (error) {
    console.error('Subscription fetch error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get available plans
router.get('/plans', authenticateToken, async (req, res) => {
  try {
    const plans = [
      {
        id: 'starter',
        name: 'Starter',
        price: 10,
        interval: 'month',
        features: [
          'Up to 10 users',
          '100GB storage',
          'Basic email support',
          'Standard security'
        ],
        maxUsers: 10,
        storageLimit: 107374182400 // 100GB
      },
      {
        id: 'business',
        name: 'Business',
        price: 25,
        interval: 'month',
        features: [
          'Up to 100 users',
          '1TB storage',
          'Priority support',
          'Advanced security',
          'Custom domains',
          'API access'
        ],
        maxUsers: 100,
        storageLimit: 1099511627776 // 1TB
      },
      {
        id: 'enterprise',
        name: 'Enterprise',
        price: 50,
        interval: 'month',
        features: [
          'Unlimited users',
          'Unlimited storage',
          '24/7 phone support',
          'Enterprise security',
          'Custom domains',
          'Full API access',
          'SSO integration',
          'Audit logs'
        ],
        maxUsers: -1, // Unlimited
        storageLimit: -1 // Unlimited
      }
    ];

    res.json(plans);
  } catch (error) {
    console.error('Plans fetch error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Create checkout session
router.post('/checkout', [
  authenticateToken,
  body('planId').isIn(['starter', 'business', 'enterprise']),
  body('successUrl').isURL(),
  body('cancelUrl').isURL(),
  validate
], async (req, res) => {
  try {
    const { planId, successUrl, cancelUrl } = req.body;

    const priceMap = {
      starter: process.env.STRIPE_STARTER_PRICE_ID,
      business: process.env.STRIPE_BUSINESS_PRICE_ID,
      enterprise: process.env.STRIPE_ENTERPRISE_PRICE_ID
    };

    const session = await stripe.checkout.sessions.create({
      customer_email: req.user.email,
      payment_method_types: ['card'],
      line_items: [{
        price: priceMap[planId],
        quantity: 1,
      }],
      mode: 'subscription',
      success_url: successUrl,
      cancel_url: cancelUrl,
      metadata: {
        organizationId: req.user.organizationId,
        planId: planId
      }
    });

    res.json({ sessionId: session.id });
  } catch (error) {
    console.error('Checkout session error:', error);
    res.status(500).json({ message: 'Failed to create checkout session' });
  }
});

// Create portal session
router.post('/portal', [
  authenticateToken,
  body('returnUrl').isURL(),
  validate
], async (req, res) => {
  try {
    const { returnUrl } = req.body;

    // Get customer ID from subscription
    const { data: subscription } = await supabase
      .from('subscriptions')
      .select('stripe_subscription_id')
      .eq('organization_id', req.user.organizationId)
      .single();

    if (!subscription?.stripe_subscription_id) {
      return res.status(404).json({ message: 'No subscription found' });
    }

    const stripeSubscription = await stripe.subscriptions.retrieve(subscription.stripe_subscription_id);
    
    const session = await stripe.billingPortal.sessions.create({
      customer: stripeSubscription.customer,
      return_url: returnUrl,
    });

    res.json({ url: session.url });
  } catch (error) {
    console.error('Portal session error:', error);
    res.status(500).json({ message: 'Failed to create portal session' });
  }
});

// Get usage stats
router.get('/usage', authenticateToken, async (req, res) => {
  try {
    const organizationId = req.user.organizationId;

    // Get user count
    const { count: userCount } = await supabase
      .from('users')
      .select('*', { count: 'exact', head: true })
      .eq('organization_id', organizationId)
      .eq('is_active', true);

    // Get storage usage
    const { data: files } = await supabase
      .from('files')
      .select('size')
      .eq('organization_id', organizationId);

    const storageUsed = files?.reduce((total, file) => total + (file.size || 0), 0) || 0;

    // Get email count (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const { count: emailCount } = await supabase
      .from('emails')
      .select('*', { count: 'exact', head: true })
      .eq('organization_id', organizationId)
      .gte('created_at', thirtyDaysAgo.toISOString());

    // Get document count (last 30 days)
    const { count: documentCount } = await supabase
      .from('documents')
      .select('*', { count: 'exact', head: true })
      .eq('organization_id', organizationId)
      .gte('created_at', thirtyDaysAgo.toISOString());

    res.json({
      users: userCount || 0,
      storage: storageUsed,
      emails: emailCount || 0,
      documents: documentCount || 0,
      meetings: 0 // TODO: Implement meeting tracking
    });
  } catch (error) {
    console.error('Usage stats error:', error);
    res.status(500).json({ message: 'Failed to fetch usage stats' });
  }
});

// Get invoices
router.get('/invoices', authenticateToken, async (req, res) => {
  try {
    // Get subscription to find customer
    const { data: subscription } = await supabase
      .from('subscriptions')
      .select('stripe_subscription_id')
      .eq('organization_id', req.user.organizationId)
      .single();

    if (!subscription?.stripe_subscription_id) {
      return res.json([]);
    }

    const stripeSubscription = await stripe.subscriptions.retrieve(subscription.stripe_subscription_id);
    
    const invoices = await stripe.invoices.list({
      customer: stripeSubscription.customer,
      limit: 10
    });

    const formattedInvoices = invoices.data.map(invoice => ({
      id: invoice.id,
      amount: invoice.amount_paid,
      currency: invoice.currency,
      status: invoice.status,
      dueDate: new Date(invoice.due_date * 1000).toISOString(),
      paidAt: invoice.status_transitions.paid_at ? 
        new Date(invoice.status_transitions.paid_at * 1000).toISOString() : null,
      downloadUrl: invoice.invoice_pdf
    }));

    res.json(formattedInvoices);
  } catch (error) {
    console.error('Invoices fetch error:', error);
    res.status(500).json({ message: 'Failed to fetch invoices' });
  }
});

// Download invoice
router.get('/invoices/:id/download', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    
    const invoice = await stripe.invoices.retrieve(id);
    
    if (!invoice.invoice_pdf) {
      return res.status(404).json({ message: 'Invoice PDF not available' });
    }

    // Redirect to Stripe's PDF URL
    res.redirect(invoice.invoice_pdf);
  } catch (error) {
    console.error('Invoice download error:', error);
    res.status(500).json({ message: 'Failed to download invoice' });
  }
});

// Webhook handler for Stripe events
router.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error('Webhook signature verification failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed':
        await handleCheckoutCompleted(event.data.object);
        break;
      
      case 'invoice.payment_succeeded':
        await handlePaymentSucceeded(event.data.object);
        break;
      
      case 'invoice.payment_failed':
        await handlePaymentFailed(event.data.object);
        break;
      
      case 'customer.subscription.updated':
        await handleSubscriptionUpdated(event.data.object);
        break;
      
      case 'customer.subscription.deleted':
        await handleSubscriptionDeleted(event.data.object);
        break;
      
      default:
        console.log(`Unhandled event type ${event.type}`);
    }

    res.json({ received: true });
  } catch (error) {
    console.error('Webhook handler error:', error);
    res.status(500).json({ message: 'Webhook handler failed' });
  }
});

// Webhook handlers
async function handleCheckoutCompleted(session) {
  const { organizationId, planId } = session.metadata;
  
  const subscription = await stripe.subscriptions.retrieve(session.subscription);
  
  await supabase
    .from('subscriptions')
    .upsert({
      organization_id: organizationId,
      plan: planId,
      status: 'active',
      current_period_start: new Date(subscription.current_period_start * 1000).toISOString(),
      current_period_end: new Date(subscription.current_period_end * 1000).toISOString(),
      stripe_subscription_id: subscription.id
    });

  // Update organization plan
  await supabase
    .from('organizations')
    .update({ plan: planId })
    .eq('id', organizationId);
}

async function handlePaymentSucceeded(invoice) {
  // Update subscription status
  const subscription = await stripe.subscriptions.retrieve(invoice.subscription);
  
  await supabase
    .from('subscriptions')
    .update({
      status: 'active',
      current_period_start: new Date(subscription.current_period_start * 1000).toISOString(),
      current_period_end: new Date(subscription.current_period_end * 1000).toISOString()
    })
    .eq('stripe_subscription_id', subscription.id);
}

async function handlePaymentFailed(invoice) {
  const subscription = await stripe.subscriptions.retrieve(invoice.subscription);
  
  await supabase
    .from('subscriptions')
    .update({ status: 'past_due' })
    .eq('stripe_subscription_id', subscription.id);
}

async function handleSubscriptionUpdated(subscription) {
  await supabase
    .from('subscriptions')
    .update({
      status: subscription.status,
      current_period_start: new Date(subscription.current_period_start * 1000).toISOString(),
      current_period_end: new Date(subscription.current_period_end * 1000).toISOString(),
      cancel_at_period_end: subscription.cancel_at_period_end
    })
    .eq('stripe_subscription_id', subscription.id);
}

async function handleSubscriptionDeleted(subscription) {
  await supabase
    .from('subscriptions')
    .update({ status: 'cancelled' })
    .eq('stripe_subscription_id', subscription.id);
}

module.exports = router;