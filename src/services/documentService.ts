import { realtimeService } from './realtimeService';

interface DocumentData {
  id: string;
  title: string;
  content: string;
  type: 'document' | 'spreadsheet' | 'presentation';
  ownerId: string;
  organizationId: string;
  permissions: DocumentPermission[];
  version: number;
  isPublic: boolean;
  createdAt: string;
  updatedAt: string;
}

interface DocumentPermission {
  userId: string;
  permission: 'view' | 'comment' | 'edit' | 'owner';
}

interface DocumentVersion {
  id: string;
  version: number;
  content: string;
  authorId: string;
  createdAt: string;
}

class DocumentService {
  private baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';
  private autoSaveTimeout: NodeJS.Timeout | null = null;

  async getDocuments(): Promise<DocumentData[]> {
    const response = await fetch(`${this.baseUrl}/documents`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      }
    });

    if (!response.ok) throw new Error('Failed to fetch documents');
    return response.json();
  }

  async getDocument(documentId: string): Promise<DocumentData> {
    const response = await fetch(`${this.baseUrl}/documents/${documentId}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      }
    });

    if (!response.ok) throw new Error('Failed to fetch document');
    return response.json();
  }

  async createDocument(data: Partial<DocumentData>): Promise<DocumentData> {
    const response = await fetch(`${this.baseUrl}/documents`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      },
      body: JSON.stringify(data)
    });

    if (!response.ok) throw new Error('Failed to create document');
    return response.json();
  }

  async updateDocument(documentId: string, data: Partial<DocumentData>): Promise<DocumentData> {
    const response = await fetch(`${this.baseUrl}/documents/${documentId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      },
      body: JSON.stringify(data)
    });

    if (!response.ok) throw new Error('Failed to update document');
    return response.json();
  }

  async deleteDocument(documentId: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}/documents/${documentId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      }
    });

    if (!response.ok) throw new Error('Failed to delete document');
  }

  // Auto-save functionality
  autoSave(documentId: string, content: string, delay: number = 2000): void {
    if (this.autoSaveTimeout) {
      clearTimeout(this.autoSaveTimeout);
    }

    this.autoSaveTimeout = setTimeout(async () => {
      try {
        await this.updateDocument(documentId, { content });
        console.log('Document auto-saved');
      } catch (error) {
        console.error('Auto-save failed:', error);
      }
    }, delay);
  }

  // Real-time collaboration
  subscribeToDocument(documentId: string, onUpdate: (document: DocumentData) => void) {
    return realtimeService.subscribeToDocument(documentId, (payload) => {
      if (payload.eventType === 'UPDATE') {
        onUpdate(payload.new);
      }
    });
  }

  // Share document
  async shareDocument(documentId: string, permissions: DocumentPermission[]): Promise<void> {
    const response = await fetch(`${this.baseUrl}/documents/${documentId}/share`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      },
      body: JSON.stringify({ permissions })
    });

    if (!response.ok) throw new Error('Failed to share document');
  }

  // Get document versions
  async getDocumentVersions(documentId: string): Promise<DocumentVersion[]> {
    const response = await fetch(`${this.baseUrl}/documents/${documentId}/versions`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      }
    });

    if (!response.ok) throw new Error('Failed to fetch document versions');
    return response.json();
  }

  // Restore document version
  async restoreVersion(documentId: string, versionId: string): Promise<DocumentData> {
    const response = await fetch(`${this.baseUrl}/documents/${documentId}/versions/${versionId}/restore`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      }
    });

    if (!response.ok) throw new Error('Failed to restore document version');
    return response.json();
  }

  // Export document
  async exportDocument(documentId: string, format: 'pdf' | 'docx' | 'html'): Promise<Blob> {
    const response = await fetch(`${this.baseUrl}/documents/${documentId}/export?format=${format}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      }
    });

    if (!response.ok) throw new Error('Failed to export document');
    return response.blob();
  }

  // Generate public link
  async generatePublicLink(documentId: string): Promise<string> {
    const response = await fetch(`${this.baseUrl}/documents/${documentId}/public-link`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      }
    });

    if (!response.ok) throw new Error('Failed to generate public link');
    const data = await response.json();
    return data.publicLink;
  }
}

export const documentService = new DocumentService();