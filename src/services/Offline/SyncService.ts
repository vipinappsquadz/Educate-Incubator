// services/SyncService.ts
import RealmService from '../../database/RealmService';
import NetInfo from '@react-native-community/netinfo';

class SyncService {
  private isSyncing = false;

  async syncPendingData(): Promise<void> {
    if (this.isSyncing) return;
    
    const netInfo = await NetInfo.fetch();
    if (!netInfo.isConnected) return;

    this.isSyncing = true;
    
    try {
      const pendingSyncs = await RealmService.getPendingSyncs();
      
      for (const sync of pendingSyncs) {
        try {
          // Attempt to sync with your API
          const response = await this.sendToServer(sync.action, JSON.parse(sync.data));
          
          if (response.success) {
            await RealmService.removePendingSync(sync.id);
          } else {
            await RealmService.updatePendingSyncStatus(sync.id, 'failed');
          }
        } catch (error) {
          console.error('Sync failed for item:', sync.id, error);
          await RealmService.updatePendingSyncStatus(sync.id, 'failed');
        }
      }
    } finally {
      this.isSyncing = false;
    }
  }

  private async sendToServer(action: string, data: any): Promise<any> {
    // Implement your API call here
    // const response = await fetch(`${API_URL}/sync`, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ action, data }),
    // });
    // return response.json();
    
    // Mock response
    return { success: true };
  }

  startAutoSync(intervalMinutes: number = 5): void {
    setInterval(() => {
      this.syncPendingData();
    }, intervalMinutes * 60 * 1000);
  }
}

export default new SyncService();