import { useEffect, useRef } from 'react';
import { realtimeService } from '../services/realtimeService';

export const useDocumentRealtime = (documentId: string, onUpdate: (document: any) => void) => {
  const channelRef = useRef<any>(null);

  useEffect(() => {
    if (documentId) {
      channelRef.current = realtimeService.subscribeToDocument(documentId, onUpdate);
    }

    return () => {
      if (channelRef.current) {
        realtimeService.unsubscribe(`document:${documentId}`);
      }
    };
  }, [documentId, onUpdate]);

  return channelRef.current;
};

export const usePresence = (organizationId: string, onPresenceChange: (presence: any) => void) => {
  const channelRef = useRef<any>(null);

  useEffect(() => {
    if (organizationId) {
      channelRef.current = realtimeService.subscribeToPresence(organizationId, onPresenceChange);
    }

    return () => {
      if (channelRef.current) {
        realtimeService.unsubscribe(`presence:${organizationId}`);
      }
    };
  }, [organizationId, onPresenceChange]);

  const updatePresence = (userData: any) => {
    if (organizationId) {
      realtimeService.updatePresence(organizationId, userData);
    }
  };

  return { updatePresence };
};

export const useNotifications = (userId: string, onNotification: (notification: any) => void) => {
  const channelRef = useRef<any>(null);

  useEffect(() => {
    if (userId) {
      channelRef.current = realtimeService.subscribeToNotifications(userId, onNotification);
    }

    return () => {
      if (channelRef.current) {
        realtimeService.unsubscribe(`notifications:${userId}`);
      }
    };
  }, [userId, onNotification]);

  return channelRef.current;
};