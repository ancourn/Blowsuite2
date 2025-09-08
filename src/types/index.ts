export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  role: 'super_admin' | 'org_admin' | 'user';
  organizationId: string;
  isActive: boolean;
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Organization {
  id: string;
  name: string;
  domain: string;
  customDomain?: string;
  logo?: string;
  plan: 'starter' | 'business' | 'enterprise';
  maxUsers: number;
  currentUsers: number;
  storageLimit: number;
  storageUsed: number;
  isActive: boolean;
  settings: OrganizationSettings;
  createdAt: Date;
  updatedAt: Date;
}

export interface OrganizationSettings {
  allowExternalSharing: boolean;
  requireTwoFactor: boolean;
  sessionTimeout: number;
  passwordPolicy: PasswordPolicy;
  ssoEnabled: boolean;
  ssoProvider?: string;
  customBranding: CustomBranding;
}

export interface PasswordPolicy {
  minLength: number;
  requireUppercase: boolean;
  requireLowercase: boolean;
  requireNumbers: boolean;
  requireSymbols: boolean;
  maxAge: number;
}

export interface CustomBranding {
  primaryColor: string;
  secondaryColor: string;
  logo?: string;
  favicon?: string;
  companyName: string;
}

export interface Email {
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
  isImportant: boolean;
  threadId?: string;
  organizationId: string;
  userId: string;
  createdAt: Date;
}

export interface EmailAttachment {
  id: string;
  filename: string;
  size: number;
  mimeType: string;
  url: string;
}

export interface Document {
  id: string;
  title: string;
  content: string;
  type: 'document' | 'spreadsheet' | 'presentation';
  ownerId: string;
  organizationId: string;
  folderId?: string;
  permissions: DocumentPermission[];
  version: number;
  versions: DocumentVersion[];
  isPublic: boolean;
  publicLink?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface DocumentPermission {
  userId: string;
  permission: 'view' | 'comment' | 'edit' | 'owner';
}

export interface DocumentVersion {
  id: string;
  version: number;
  content: string;
  authorId: string;
  createdAt: Date;
}

export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  startTime: Date;
  endTime: Date;
  location?: string;
  attendees: EventAttendee[];
  organizerId: string;
  organizationId: string;
  calendarId: string;
  isRecurring: boolean;
  recurrenceRule?: string;
  reminders: EventReminder[];
  meetingLink?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface EventAttendee {
  userId: string;
  email: string;
  status: 'pending' | 'accepted' | 'declined' | 'tentative';
}

export interface EventReminder {
  type: 'email' | 'popup';
  minutes: number;
}

export interface FileItem {
  id: string;
  name: string;
  type: 'file' | 'folder';
  size?: number;
  mimeType?: string;
  url?: string;
  parentId?: string;
  ownerId: string;
  organizationId: string;
  permissions: FilePermission[];
  isPublic: boolean;
  publicLink?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface FilePermission {
  userId: string;
  permission: 'view' | 'edit' | 'owner';
}

export interface AuditLog {
  id: string;
  userId: string;
  organizationId: string;
  action: string;
  resource: string;
  resourceId: string;
  details: Record<string, any>;
  ipAddress: string;
  userAgent: string;
  createdAt: Date;
}

export interface Subscription {
  id: string;
  organizationId: string;
  plan: 'starter' | 'business' | 'enterprise';
  status: 'active' | 'cancelled' | 'past_due';
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
  cancelAtPeriodEnd: boolean;
  stripeSubscriptionId?: string;
  createdAt: Date;
  updatedAt: Date;
}