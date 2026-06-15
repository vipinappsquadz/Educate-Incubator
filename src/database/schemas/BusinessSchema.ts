// database/schemas/BusinessSchema.ts
import Realm from 'realm';

// Business Form Data Schema
export class BusinessForm extends Realm.Object {
  static schema = {
    name: 'BusinessForm',
    primaryKey: 'id',
    properties: {
      id: 'string',
      userId: 'string',
      role: 'string',
      
      // Step 1: Business Type
      businessTypes: 'string[]',
      selectedBusinessTypeIds: 'string[]',
      
      // Step 2: Business Description
      businessName: 'string',
      businessDescription: 'string',
      businessYears: 'string',
      ideaDescription: 'string',
      keyFeatures: 'string',
      
      // Step 3: Media
      ImageorVideo: 'string?', // Store as JSON string
      
      // Step 4: Team
      teamSize: 'string',
      shortTermGoals: 'string',
      longTermGoals: 'string',
      successMetrics: 'string',
      
      // Step 5: Customer
      projectStage: 'string',
      portfolioLink: 'string',
      
      // Step 6: Growth
      businessGrowthNeeds: 'string[]',
      businessGrowthLabels: 'string[]',
      customGrowthNeed: 'string',
      whatAchieve: 'string',
      
      // Step 7: Employment
      employmentPotential: 'string',
      initialTeam: 'string',
      futureJobs: 'string',
      requiredSkills: 'string',
      
      // Step 8: Experience
      hasExperience: 'bool?',
      experienceDetails: 'string',
      yearsOfExp: 'string',
      teamExperience: 'string',
      
      // Step 9: Support
      supportNeeded: 'string[]',
      supportDetails: 'string',
      investmentRequired: 'string',
      operateFrom: 'string',
      customLocation: 'string',
      city: 'string',
      
      // Step 10: Financial
      monthlyEarnings: 'string',
      businessPlan: 'string',
      
      // Sync Status
      isSynced: { type: 'bool', default: false },
      lastModified: 'date',
      createdAt: 'date',
      updatedAt: 'date',
    },
  };
}

// Progress Schema
export class Progress extends Realm.Object {
  static schema = {
    name: 'Progress',
    primaryKey: 'userId',
    properties: {
      userId: 'string',
      currentStep: 'int',
      totalSteps: 'int',
      completedSteps: 'int[]',
      role: 'string',
      isCompleted: { type: 'bool', default: false },
      lastUpdated: 'date',
    },
  };
}

// Pending Sync Queue Schema
export class PendingSync extends Realm.Object {
  static schema = {
    name: 'PendingSync',
    primaryKey: 'id',
    properties: {
      id: 'string',
      action: 'string', // 'create', 'update', 'delete'
      data: 'string', // JSON string of data
      timestamp: 'date',
      retryCount: { type: 'int', default: 0 },
      status: { type: 'string', default: 'pending' }, // pending, success, failed
    },
  };
}

// Media Cache Schema
export class MediaCache extends Realm.Object {
  static schema = {
    name: 'MediaCache',
    primaryKey: 'id',
    properties: {
      id: 'string',
      uri: 'string',
      localPath: 'string',
      size: 'int',
      type: 'string',
      createdAt: 'date',
    },
  };
}