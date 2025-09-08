interface EmailMessage {
  id: string;
  from: string;
  to: string[];
  cc?: string[];
  bcc?: string[];
  subject: string;
  body: string;
  isHtml: boolean;
  attachments?: EmailAttachment[];
  folderId: string;
  isRead: boolean;
  isStarred: boolean;
  threadId?: string;
  createdAt: string;
}

interface EmailAttachment {
  id: string;
  filename: string;
  size: number;
  mimeType: string;
  url: string;
}

interface ComposeEmailData {
  to: string[];
  cc?: string[];
  bcc?: string[];
  subject: string;
  body: string;
  isHtml?: boolean;
  attachments?: File[];
}

class EmailService {
  private baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

  async getEmails(folderId: string = 'inbox'): Promise<EmailMessage[]> {
    const response = await fetch(`${this.baseUrl}/emails?folder=${folderId}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      }
    });

    if (!response.ok) throw new Error('Failed to fetch emails');
    return response.json();
  }

  async getEmail(emailId: string): Promise<EmailMessage> {
    const response = await fetch(`${this.baseUrl}/emails/${emailId}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      }
    });

    if (!response.ok) throw new Error('Failed to fetch email');
    return response.json();
  }

  async sendEmail(emailData: ComposeEmailData): Promise<EmailMessage> {
    const formData = new FormData();
    
    formData.append('to', JSON.stringify(emailData.to));
    if (emailData.cc) formData.append('cc', JSON.stringify(emailData.cc));
    if (emailData.bcc) formData.append('bcc', JSON.stringify(emailData.bcc));
    formData.append('subject', emailData.subject);
    formData.append('body', emailData.body);
    formData.append('isHtml', String(emailData.isHtml || false));

    // Add attachments
    if (emailData.attachments) {
      emailData.attachments.forEach((file, index) => {
        formData.append(`attachment_${index}`, file);
      });
    }

    const response = await fetch(`${this.baseUrl}/emails/send`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      },
      body: formData
    });

    if (!response.ok) throw new Error('Failed to send email');
    return response.json();
  }

  async markAsRead(emailId: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}/emails/${emailId}/read`, {
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      }
    });

    if (!response.ok) throw new Error('Failed to mark email as read');
  }

  async markAsStarred(emailId: string, starred: boolean): Promise<void> {
    const response = await fetch(`${this.baseUrl}/emails/${emailId}/star`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      },
      body: JSON.stringify({ starred })
    });

    if (!response.ok) throw new Error('Failed to update star status');
  }

  async moveToFolder(emailId: string, folderId: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}/emails/${emailId}/move`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      },
      body: JSON.stringify({ folderId })
    });

    if (!response.ok) throw new Error('Failed to move email');
  }

  async deleteEmail(emailId: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}/emails/${emailId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      }
    });

    if (!response.ok) throw new Error('Failed to delete email');
  }

  async searchEmails(query: string): Promise<EmailMessage[]> {
    const response = await fetch(`${this.baseUrl}/emails/search?q=${encodeURIComponent(query)}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      }
    });

    if (!response.ok) throw new Error('Failed to search emails');
    return response.json();
  }

  async getEmailThread(threadId: string): Promise<EmailMessage[]> {
    const response = await fetch(`${this.baseUrl}/emails/thread/${threadId}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      }
    });

    if (!response.ok) throw new Error('Failed to fetch email thread');
    return response.json();
  }

  async replyToEmail(emailId: string, replyData: Partial<ComposeEmailData>): Promise<EmailMessage> {
    const response = await fetch(`${this.baseUrl}/emails/${emailId}/reply`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      },
      body: JSON.stringify(replyData)
    });

    if (!response.ok) throw new Error('Failed to reply to email');
    return response.json();
  }

  async forwardEmail(emailId: string, forwardData: Partial<ComposeEmailData>): Promise<EmailMessage> {
    const response = await fetch(`${this.baseUrl}/emails/${emailId}/forward`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      },
      body: JSON.stringify(forwardData)
    });

    if (!response.ok) throw new Error('Failed to forward email');
    return response.json();
  }
}

export const emailService = new EmailService();