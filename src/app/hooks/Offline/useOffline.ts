// app/hooks/Offline/useOffline.ts
import { useEffect, useState } from 'react';
import NetInfo from '@react-native-community/netinfo';
import RealmService from '../../../database/RealmService';

export const useOffline = () => {
  const [isOnline, setIsOnline] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [pendingCount, setPendingCount] = useState(0);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      const connected = state.isConnected ?? false;
      setIsOnline(connected);
      
      if (connected) {
        syncPendingData();
      }
    });

    loadPendingCount();
    return () => unsubscribe();
  }, []);

  const loadPendingCount = async () => {
    try {
      const pending = await RealmService.getPendingSyncs();
      setPendingCount(pending.length);
    } catch (error) {
      console.error('Error loading pending count:', error);
    }
  };

  const syncPendingData = async () => {
    if (isSyncing) return;
    
    setIsSyncing(true);
    try {
      const pendingSyncs = await RealmService.getPendingSyncs();
      
      for (const sync of pendingSyncs) {
        try {
          // Replace with your actual API endpoint
          const response = await fetch('YOUR_API_URL/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: sync.data,
          });
          
          if (response.ok) {
            await RealmService.removePendingSync(sync.id);
          }
        } catch (error) {
          console.error('Sync failed:', error);
        }
      }
      await loadPendingCount();
    } finally {
      setIsSyncing(false);
    }
  };

  // Save data offline (single field or whole object)
  const saveOffline = async (data: any) => {
    try {
      const userId = data.userId || data.id || 'default_user';
      await RealmService.saveBusinessForm({
        ...data,
        userId: userId,
        updatedAt: new Date(),
      });
      console.log('✅ Saved to Realm');
    } catch (error) {
      console.error('Error saving to Realm:', error);
    }
  };

  // Load offline data
  const getOffline = async (userId: string) => {
    try {
      return await RealmService.getBusinessForm(userId);
    } catch (error) {
      console.error('Error loading from Realm:', error);
      return null;
    }
  };

  return {
    isOnline,
    isSyncing,
    pendingCount,
    saveOffline,
    getOffline,
    syncPendingData,
  };
};