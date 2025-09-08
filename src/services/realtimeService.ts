import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL!,
  import.meta.env.VITE_SUPABASE_ANON_KEY!
);

export class RealtimeService {
  private static instance: RealtimeService;
  private subscriptions: Map<string, any> = new Map();

  static getInstance(): RealtimeService {
    if (!RealtimeService.instance) {
      RealtimeService.instance = new RealtimeService();
    }
    return RealtimeService.instance;
  }

  // Document collaboration
  subscribeToDocument(documentId: string, callback: (payload: any) => void) {
    const channel = supabase
      .channel(`document:${documentId}`)
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'documents',
        filter: `id=eq.${documentId}`
      }, callback)
      .subscribe();

    this.subscriptions.set(`document:${documentId}`, channel);
    return channel;
  }

  // User presence
  subscribeToPresence(organizationId: string, callback: (payload: any) => void) {
    const channel = supabase
      .channel(`presence:${organizationId}`)
      .on('presence', { event: 'sync' }, callback)
      .on('presence', { event: 'join' }, callback)
      .on('presence', { event: 'leave' }, callback)
      .subscribe();

    this.subscriptions.set(`presence:${organizationId}`, channel);
    return channel;
  }

  // Real-time notifications
  subscribeToNotifications(userId: string, callback: (payload: any) => void) {
    const channel = supabase
      .channel(`notifications:${userId}`)
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'notifications',
        filter: `user_id=eq.${userId}`
      }, callback)
      .subscribe();

    this.subscriptions.set(`notifications:${userId}`, channel);
    return channel;
  }

  // Update user presence
  async updatePresence(organizationId: string, userData: any) {
    const channel = this.subscriptions.get(`presence:${organizationId}`);
    if (channel) {
      await channel.track(userData);
    }
  }

  // Unsubscribe from channel
  unsubscribe(key: string) {
    const channel = this.subscriptions.get(key);
    if (channel) {
      supabase.removeChannel(channel);
      this.subscriptions.delete(key);
    }
  }

  // Cleanup all subscriptions
  cleanup() {
    this.subscriptions.forEach((channel) => {
      supabase.removeChannel(channel);
    });
    this.subscriptions.clear();
  }
}

export const realtimeService = RealtimeService.getInstance();