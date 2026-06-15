// database/RealmService.ts
import Realm from 'realm';
import { BusinessForm, Progress, PendingSync, MediaCache } from './schemas/BusinessSchema';

class RealmService {
  private realm: Realm | null = null;
  private isInitialized = false;

  async initialize(): Promise<void> {
    try {
      if (this.isInitialized && this.realm && !this.realm.isClosed) {
        console.log('Realm already initialized');
        return;
      }

      this.realm = await Realm.open({
        schema: [BusinessForm, Progress, PendingSync, MediaCache],
        schemaVersion: 2,
        deleteRealmIfMigrationNeeded: __DEV__,
      });
      
      this.isInitialized = true;
      console.log('✅ Realm database initialized successfully');
    } catch (error) {
      console.error('❌ Failed to initialize Realm:', error);
      throw error;
    }
  }

  getRealm(): Realm {
    if (!this.realm || this.realm.isClosed) {
      throw new Error('Realm not initialized. Call initialize() first.');
    }
    return this.realm;
  }

  isRealmReady(): boolean {
    return this.isInitialized && this.realm !== null && !this.realm.isClosed;
  }

  // ========== Business Form Operations ==========
  
  async saveBusinessForm(data: any): Promise<void> {
    const realm = this.getRealm();
    try {
      realm.write(() => {
        const existing = realm.objectForPrimaryKey('BusinessForm', data.id || data.userId);
        
        if (existing) {
          // Update existing record
          existing.businessTypes = data.businessTypes || existing.businessTypes;
          existing.selectedBusinessTypeIds = data.selectedBusinessTypeIds || existing.selectedBusinessTypeIds;
          existing.businessName = data.businessName ?? existing.businessName;
          existing.businessDescription = data.businessDescription ?? existing.businessDescription;
          existing.businessYears = data.businessYears ?? existing.businessYears;
          existing.ideaDescription = data.ideaDescription ?? existing.ideaDescription;
          existing.keyFeatures = data.keyFeatures ?? existing.keyFeatures;
          existing.ImageorVideo = data.ImageorVideo ? JSON.stringify(data.ImageorVideo) : existing.ImageorVideo;
          existing.targetAudience = data.targetAudience ?? existing.targetAudience;
          existing.teamSize = data.teamSize ?? existing.teamSize;
          existing.shortTermGoals = data.shortTermGoals ?? existing.shortTermGoals;
          existing.longTermGoals = data.longTermGoals ?? existing.longTermGoals;
          existing.successMetrics = data.successMetrics ?? existing.successMetrics;
          existing.projectStage = data.projectStage ?? existing.projectStage;
          existing.portfolioLink = data.portfolioLink ?? existing.portfolioLink;
          existing.businessGrowthNeeds = data.businessGrowthNeeds || existing.businessGrowthNeeds;
          existing.businessGrowthLabels = data.businessGrowthLabels || existing.businessGrowthLabels;
          existing.customGrowthNeed = data.customGrowthNeed ?? existing.customGrowthNeed;
          existing.whatAchieve = data.whatAchieve ?? existing.whatAchieve;
          existing.employmentPotential = data.employmentPotential ?? existing.employmentPotential;
          existing.initialTeam = data.initialTeam ?? existing.initialTeam;
          existing.futureJobs = data.futureJobs ?? existing.futureJobs;
          existing.requiredSkills = data.requiredSkills ?? existing.requiredSkills;
          existing.hasExperience = data.hasExperience ?? existing.hasExperience;
          existing.experienceDetails = data.experienceDetails ?? existing.experienceDetails;
          existing.yearsOfExp = data.yearsOfExp ?? existing.yearsOfExp;
          existing.teamExperience = data.teamExperience ?? existing.teamExperience;
          existing.supportNeeded = data.supportNeeded || existing.supportNeeded;
          existing.supportDetails = data.supportDetails ?? existing.supportDetails;
          existing.investmentRequired = data.investmentRequired ?? existing.investmentRequired;
          existing.operateFrom = data.operateFrom ?? existing.operateFrom;
          existing.customLocation = data.customLocation ?? existing.customLocation;
          existing.city = data.city ?? existing.city;
          existing.monthlyEarnings = data.monthlyEarnings ?? existing.monthlyEarnings;
          existing.businessPlan = data.businessPlan ?? existing.businessPlan;
          existing.role = data.role ?? existing.role;
          existing.isSynced = false;
          existing.updatedAt = new Date();
        } else {
          // Create new record
          realm.create('BusinessForm', {
            id: data.id || data.userId || Date.now().toString(),
            userId: data.userId || '',
            role: data.role || '',
            businessTypes: data.businessTypes || [],
            selectedBusinessTypeIds: data.selectedBusinessTypeIds || [],
            businessName: data.businessName || '',
            businessDescription: data.businessDescription || '',
            businessYears: data.businessYears || '',
            ideaDescription: data.ideaDescription || '',
            keyFeatures: data.keyFeatures || '',
            ImageorVideo: data.ImageorVideo ? JSON.stringify(data.ImageorVideo) : null,
            targetAudience: data.targetAudience || '',
            teamSize: data.teamSize || '',
            shortTermGoals: data.shortTermGoals || '',
            longTermGoals: data.longTermGoals || '',
            successMetrics: data.successMetrics || '',
            projectStage: data.projectStage || '',
            portfolioLink: data.portfolioLink || '',
            businessGrowthNeeds: data.businessGrowthNeeds || [],
            businessGrowthLabels: data.businessGrowthLabels || [],
            customGrowthNeed: data.customGrowthNeed || '',
            whatAchieve: data.whatAchieve || '',
            employmentPotential: data.employmentPotential || '',
            initialTeam: data.initialTeam || '',
            futureJobs: data.futureJobs || '',
            requiredSkills: data.requiredSkills || '',
            hasExperience: data.hasExperience ?? null,
            experienceDetails: data.experienceDetails || '',
            yearsOfExp: data.yearsOfExp || '',
            teamExperience: data.teamExperience || '',
            supportNeeded: data.supportNeeded || [],
            supportDetails: data.supportDetails || '',
            investmentRequired: data.investmentRequired || '',
            operateFrom: data.operateFrom || '',
            customLocation: data.customLocation || '',
            city: data.city || '',
            monthlyEarnings: data.monthlyEarnings || '',
            businessPlan: data.businessPlan || '',
            isSynced: false,
            lastModified: new Date(),
            createdAt: new Date(),
            updatedAt: new Date(),
          });
        }
      });
      
      console.log('✅ Business form saved to Realm');
    } catch (error) {
      console.error('❌ Error saving business form:', error);
      throw error;
    }
  }

  async getBusinessForm(userId: string): Promise<any | null> {
    const realm = this.getRealm();
    try {
      const form = realm.objectForPrimaryKey('BusinessForm', userId);
      if (form) {
        const formData = form.toJSON();
        // Parse JSON string back to object
        if (formData.ImageorVideo && typeof formData.ImageorVideo === 'string') {
          formData.ImageorVideo = JSON.parse(formData.ImageorVideo);
        }
        return formData;
      }
      return null;
    } catch (error) {
      console.error('❌ Error getting business form:', error);
      return null;
    }
  }

  async getAllBusinessForms(): Promise<any[]> {
    const realm = this.getRealm();
    try {
      const forms = realm.objects('BusinessForm');
      return Array.from(forms).map(form => {
        const formData = form.toJSON();
        if (formData.ImageorVideo && typeof formData.ImageorVideo === 'string') {
          formData.ImageorVideo = JSON.parse(formData.ImageorVideo);
        }
        return formData;
      });
    } catch (error) {
      console.error('❌ Error getting all forms:', error);
      return [];
    }
  }

  async deleteBusinessForm(userId: string): Promise<void> {
    const realm = this.getRealm();
    try {
      realm.write(() => {
        const form = realm.objectForPrimaryKey('BusinessForm', userId);
        if (form) {
          realm.delete(form);
          console.log('✅ Business form deleted');
        }
      });
    } catch (error) {
      console.error('❌ Error deleting business form:', error);
      throw error;
    }
  }

  // ========== Progress Operations ==========
  
  async saveProgress(progress: any): Promise<void> {
    const realm = this.getRealm();
    try {
      realm.write(() => {
        const existing = realm.objectForPrimaryKey('Progress', progress.userId);
        
        if (existing) {
          existing.currentStep = progress.currentStep;
          existing.completedSteps = progress.completedSteps;
          existing.role = progress.role;
          existing.isCompleted = progress.isCompleted;
          existing.lastUpdated = new Date();
        } else {
          realm.create('Progress', {
            userId: progress.userId,
            currentStep: progress.currentStep || 1,
            totalSteps: progress.totalSteps || 0,
            completedSteps: progress.completedSteps || [],
            role: progress.role || '',
            isCompleted: progress.isCompleted || false,
            lastUpdated: new Date(),
          });
        }
      });
      console.log('✅ Progress saved to Realm');
    } catch (error) {
      console.error('❌ Error saving progress:', error);
      throw error;
    }
  }

  async getProgress(userId: string): Promise<any | null> {
    const realm = this.getRealm();
    try {
      const progress = realm.objectForPrimaryKey('Progress', userId);
      return progress ? progress.toJSON() : null;
    } catch (error) {
      console.error('❌ Error getting progress:', error);
      return null;
    }
  }

  async updateCurrentStep(userId: string, step: number): Promise<void> {
    const realm = this.getRealm();
    try {
      realm.write(() => {
        const progress = realm.objectForPrimaryKey('Progress', userId);
        if (progress) {
          progress.currentStep = step;
          progress.lastUpdated = new Date();
        }
      });
      console.log('✅ Current step updated');
    } catch (error) {
      console.error('❌ Error updating current step:', error);
    }
  }

  // ========== Pending Sync Operations ==========
  
  async addToPendingSync(action: string, data: any): Promise<string> {
    const realm = this.getRealm();
    const id = `${Date.now()}_${Math.random().toString(36).substring(7)}`;
    try {
      realm.write(() => {
        realm.create('PendingSync', {
          id: id,
          action: action,
          data: JSON.stringify(data),
          timestamp: new Date(),
          retryCount: 0,
          status: 'pending',
        });
      });
      console.log('✅ Added to pending sync queue');
      return id;
    } catch (error) {
      console.error('❌ Error adding to pending sync:', error);
      throw error;
    }
  }

  async getPendingSyncs(): Promise<any[]> {
    const realm = this.getRealm();
    try {
      const pending = realm.objects('PendingSync').filtered('status = "pending"');
      return Array.from(pending).map(item => item.toJSON());
    } catch (error) {
      console.error('❌ Error getting pending syncs:', error);
      return [];
    }
  }

  async getFailedSyncs(): Promise<any[]> {
    const realm = this.getRealm();
    try {
      const failed = realm.objects('PendingSync').filtered('status = "failed" AND retryCount < 3');
      return Array.from(failed).map(item => item.toJSON());
    } catch (error) {
      console.error('❌ Error getting failed syncs:', error);
      return [];
    }
  }

  async updatePendingSyncStatus(id: string, status: string, error?: string): Promise<void> {
    const realm = this.getRealm();
    try {
      realm.write(() => {
        const item = realm.objectForPrimaryKey('PendingSync', id);
        if (item) {
          item.status = status;
          if (status === 'failed') {
            item.retryCount += 1;
          }
          if (error) {
            // You might want to add an error field to your schema
            console.log('Sync error:', error);
          }
        }
      });
      console.log(`✅ Pending sync ${id} status updated to ${status}`);
    } catch (error) {
      console.error('❌ Error updating pending sync:', error);
    }
  }

  async removePendingSync(id: string): Promise<void> {
    const realm = this.getRealm();
    try {
      realm.write(() => {
        const item = realm.objectForPrimaryKey('PendingSync', id);
        if (item) {
          realm.delete(item);
          console.log('✅ Pending sync removed');
        }
      });
    } catch (error) {
      console.error('❌ Error removing pending sync:', error);
    }
  }

  async clearAllPendingSyncs(): Promise<void> {
    const realm = this.getRealm();
    try {
      realm.write(() => {
        const allPending = realm.objects('PendingSync');
        realm.delete(allPending);
      });
      console.log('✅ All pending syncs cleared');
    } catch (error) {
      console.error('❌ Error clearing pending syncs:', error);
    }
  }

  // ========== Media Cache Operations ==========
  
  async cacheMedia(media: any): Promise<void> {
    const realm = this.getRealm();
    try {
      realm.write(() => {
        realm.create('MediaCache', {
          id: media.id || `${Date.now()}_${Math.random()}`,
          uri: media.uri,
          localPath: media.localPath,
          size: media.size || 0,
          type: media.type || 'image',
          createdAt: new Date(),
        });
      });
      console.log('✅ Media cached');
    } catch (error) {
      console.error('❌ Error caching media:', error);
    }
  }

  async getCachedMedia(id: string): Promise<any | null> {
    const realm = this.getRealm();
    try {
      const media = realm.objectForPrimaryKey('MediaCache', id);
      return media ? media.toJSON() : null;
    } catch (error) {
      console.error('❌ Error getting cached media:', error);
      return null;
    }
  }

  async getAllCachedMedia(): Promise<any[]> {
    const realm = this.getRealm();
    try {
      const media = realm.objects('MediaCache');
      return Array.from(media).map(item => item.toJSON());
    } catch (error) {
      console.error('❌ Error getting all cached media:', error);
      return [];
    }
  }

  async clearOldCache(daysOld: number = 7): Promise<void> {
    const realm = this.getRealm();
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - daysOld);
    
    try {
      realm.write(() => {
        const oldCache = realm.objects('MediaCache').filtered('createdAt < $0', cutoffDate);
        realm.delete(oldCache);
      });
      console.log('✅ Old cache cleared');
    } catch (error) {
      console.error('❌ Error clearing old cache:', error);
    }
  }

  // ========== Cleanup Operations ==========
  
  async clearOldData(daysOld: number = 30): Promise<void> {
    const realm = this.getRealm();
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - daysOld);
    
    try {
      realm.write(() => {
        // Delete old completed forms
        const oldForms = realm.objects('BusinessForm').filtered('updatedAt < $0 AND isSynced = true', cutoffDate);
        realm.delete(oldForms);
        
        // Delete old pending syncs
        const oldPending = realm.objects('PendingSync').filtered('timestamp < $0', cutoffDate);
        realm.delete(oldPending);
      });
      console.log('✅ Old data cleared');
    } catch (error) {
      console.error('❌ Error clearing old data:', error);
    }
  }

  // ========== Utility Methods ==========
  
  async getDatabaseStats(): Promise<any> {
    const realm = this.getRealm();
    try {
      const formsCount = realm.objects('BusinessForm').length;
      const pendingCount = realm.objects('PendingSync').length;
      const mediaCount = realm.objects('MediaCache').length;
      
      return {
        formsCount,
        pendingCount,
        mediaCount,
        totalRecords: formsCount + pendingCount + mediaCount,
      };
    } catch (error) {
      console.error('❌ Error getting database stats:', error);
      return null;
    }
  }

  async compactDatabase(): Promise<void> {
    const realm = this.getRealm();
    try {
      await realm.writeCopyTo(realm.path + '.compact');
      console.log('✅ Database compacted');
    } catch (error) {
      console.error('❌ Error compacting database:', error);
    }
  }

  // Close Realm connection
  close(): void {
    if (this.realm && !this.realm.isClosed) {
      this.realm.close();
      this.realm = null;
      this.isInitialized = false;
      console.log('Realm connection closed');
    }
  }
}

// Export singleton instance
export default new RealmService();