interface Subscription {
  id: string;
  organizationId: string;
  plan: 'starter' | 'business' | 'enterprise';
  status: 'active' | 'cancelled' | 'past_due';
  currentPeriodStart: string;
  currentPeriodEnd: string;
  cancelAtPeriodEnd: boolean;
  stripeSubscriptionId?: string;
  createdAt: string;
  updatedAt: string;
}

interface BillingPlan {
  id: string;
  name: string;
  price: number;
  interval: 'month' | 'year';
  features: string[];
  maxUsers: number;
  storageLimit: number;
}

interface Invoice {
  id: string;
  subscriptionId: string;
  amount: number;
  currency: string;
  status: 'paid' | 'pending' | 'failed';
  dueDate: string;
  paidAt?: string;
  downloadUrl?: string;
}

interface UsageStats {
  users: number;
  storage: number;
  emails: number;
  documents: number;
  meetings: number;
}

class BillingService {
  private baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

  async getSubscription(): Promise<Subscription | null> {
    const response = await fetch(`${this.baseUrl}/billing/subscription`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      }
    });

    if (response.status === 404) return null;
    if (!response.ok) throw new Error('Failed to fetch subscription');
    return response.json();
  }

  async getPlans(): Promise<BillingPlan[]> {
    const response = await fetch(`${this.baseUrl}/billing/plans`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      }
    });

    if (!response.ok) throw new Error('Failed to fetch plans');
    return response.json();
  }

  async createSubscription(planId: string, paymentMethodId: string): Promise<Subscription> {
    const response = await fetch(`${this.baseUrl}/billing/subscription`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      },
      body: JSON.stringify({
        planId,
        paymentMethodId
      })
    });

    if (!response.ok) throw new Error('Failed to create subscription');
    return response.json();
  }

  async updateSubscription(planId: string): Promise<Subscription> {
    const response = await fetch(`${this.baseUrl}/billing/subscription`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      },
      body: JSON.stringify({ planId })
    });

    if (!response.ok) throw new Error('Failed to update subscription');
    return response.json();
  }

  async cancelSubscription(): Promise<Subscription> {
    const response = await fetch(`${this.baseUrl}/billing/subscription/cancel`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      }
    });

    if (!response.ok) throw new Error('Failed to cancel subscription');
    return response.json();
  }

  async reactivateSubscription(): Promise<Subscription> {
    const response = await fetch(`${this.baseUrl}/billing/subscription/reactivate`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      }
    });

    if (!response.ok) throw new Error('Failed to reactivate subscription');
    return response.json();
  }

  async getInvoices(): Promise<Invoice[]> {
    const response = await fetch(`${this.baseUrl}/billing/invoices`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      }
    });

    if (!response.ok) throw new Error('Failed to fetch invoices');
    return response.json();
  }

  async downloadInvoice(invoiceId: string): Promise<Blob> {
    const response = await fetch(`${this.baseUrl}/billing/invoices/${invoiceId}/download`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      }
    });

    if (!response.ok) throw new Error('Failed to download invoice');
    return response.blob();
  }

  async getUsageStats(): Promise<UsageStats> {
    const response = await fetch(`${this.baseUrl}/billing/usage`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      }
    });

    if (!response.ok) throw new Error('Failed to fetch usage stats');
    return response.json();
  }

  async updatePaymentMethod(paymentMethodId: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}/billing/payment-method`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      },
      body: JSON.stringify({ paymentMethodId })
    });

    if (!response.ok) throw new Error('Failed to update payment method');
  }

  async getPaymentMethods(): Promise<any[]> {
    const response = await fetch(`${this.baseUrl}/billing/payment-methods`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      }
    });

    if (!response.ok) throw new Error('Failed to fetch payment methods');
    return response.json();
  }

  async createSetupIntent(): Promise<{ clientSecret: string }> {
    const response = await fetch(`${this.baseUrl}/billing/setup-intent`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      }
    });

    if (!response.ok) throw new Error('Failed to create setup intent');
    return response.json();
  }

  // Stripe integration helpers
  async createCheckoutSession(planId: string, successUrl: string, cancelUrl: string): Promise<{ sessionId: string }> {
    const response = await fetch(`${this.baseUrl}/billing/checkout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      },
      body: JSON.stringify({
        planId,
        successUrl,
        cancelUrl
      })
    });

    if (!response.ok) throw new Error('Failed to create checkout session');
    return response.json();
  }

  async createPortalSession(returnUrl: string): Promise<{ url: string }> {
    const response = await fetch(`${this.baseUrl}/billing/portal`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      },
      body: JSON.stringify({ returnUrl })
    });

    if (!response.ok) throw new Error('Failed to create portal session');
    return response.json();
  }
}

export const billingService = new BillingService();