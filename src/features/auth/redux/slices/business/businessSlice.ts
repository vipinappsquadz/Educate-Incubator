// // features/business/businessSlice.ts
// import { createSlice, PayloadAction } from '@reduxjs/toolkit';
// import { BusinessFormData } from '../../../types/business.types';

// const initialState: BusinessFormData = {
//   // Step 1
//   businessTypes: [],
//   selectedBusinessTypeIds: [],
//   yourIdea: '',

//   // Step 2
//   businessName: '',
//   businessDescription: '',
//   businessYears: '',
//   ideaDescription: '',
//   keyFeatures: '',

//   // Step 3
//   ImageorVideo: null,
//   targetAudience: '',

//   // Step 4
//   teamSize: '',
//   shortTermGoals: '',
//   longTermGoals: '',
//   successMetrics: '',

//   // Step 5
//   projectStage: '',
//   portfolioLink: '',

//   // Step 6
//   businessGrowthNeeds: [],
//   businessGrowthLabels: [],
//   customGrowthNeed: '',
//   operateFrom: '',
//   customLocation: '',
//   city: '',

//   // Step 7
//   employmentPotential: '',
//   initialTeam: '',
//   futureJobs: '',
//   requiredSkills: '',

//   // Step 8
//   whatAchieve: '',
//   whatAchieveList: [],
//   whatAchieveLabels: [],
//   hasExperience: null,
//   experienceDetails: '',
//   yearsOfExp: '',
//   teamExperience: '',

//   // Step 9
//   supportNeeded: [],
//   supportDetails: '',
//   investmentRequired: '',

//   // Step 10
//   monthlyEarnings: '',
// };

// const businessSlice = createSlice({
//   name: 'business',
//   initialState,
//   reducers: {
//     updateBusinessData: (state, action: PayloadAction<Partial<BusinessFormData>>) => {
//       return { ...state, ...action.payload };
//     },
//     resetBusinessData: () => initialState,
//     clearField: (state, action: PayloadAction<keyof BusinessFormData>) => {
//       delete state[action.payload];
//     },
//   },
// });

// export const { updateBusinessData, resetBusinessData, clearField } = businessSlice.actions;
// export default businessSlice.reducer;



// redux/slices/business/businessSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface MediaObject {
  uri: string;
  type: string;
  name: string;
  width?: number;
  height?: number;
  size?: number;
  duration?: number;
  mediaType?: 'image' | 'video';
}

export interface BusinessState {
  // ========== STEP 1: Business Type Selection ==========
  businessTypes: string[];           // Selected business type labels
  selectedBusinessTypeIds: string[]; // Selected business type IDs
  
  // ========== STEP 2: Business Description ==========
  businessName: string;               // Business name
  businessDescription: string;        // What do you sell or do?
  businessYears: string;              // Years of experience
  ideaDescription: string;            // Detailed idea description
  keyFeatures: string;                // Key features of the business
  
  // ========== STEP 3: Media Upload ==========
  ImageorVideo: MediaObject | null;   // Uploaded image or video
  targetAudience: string;             // Target audience description
  
  // ========== STEP 4: Team Information ==========
  teamSize: string;                   // Who works with you?
  teamDescription: string;            // Additional team details
  shortTermGoals: string;             // Short-term goals
  longTermGoals: string;              // Long-term goals
  successMetrics: string;             // Success metrics
  
  // ========== STEP 5: Customer Acquisition ==========
  projectStage: string;               // How customers find you
  customerChannel: string;            // Primary customer channel
  portfolioLink: string;              // Portfolio/Work link
  
  // ========== STEP 6: Growth & Support ==========
  businessGrowthNeeds: string[];      // Selected growth needs IDs
  businessGrowthLabels: string[];     // Selected growth needs labels
  customGrowthNeed: string;           // Custom growth need input
  whatAchieve: string;                // What you want to achieve
  whatAchieveList: string[];          // Multiple achievement selections
  whatAchieveLabels: string[];        // Achievement labels
  
  // ========== STEP 7: Employment Potential ==========
  employmentPotential: string;        // How many people could you hire?
  initialTeam: string;                // Initial team size
  futureJobs: string;                 // Future job creation
  requiredSkills: string;             // Required skills/roles
  
  // ========== STEP 8: Experience & Background ==========
  hasExperience: boolean | null;      // Whether user has experience
  experienceDetails: string;          // Experience description
  yearsOfExp: string;                 // Years of experience
  teamExperience: string;             // Team members' experience
  
  // ========== STEP 9: Community Impact & Location ==========
  supportNeeded: string[];            // Types of support needed
  supportDetails: string;             // Support details description
  investmentRequired: string;         // Investment amount needed
  operateFrom: string;                // Operating location
  customLocation: string;             // Custom location input
  city: string;                       // City name
  
  // ========== STEP 10: Financial Information ==========
  monthlyEarnings: string;            // Monthly earnings range
  businessPlan: string;               // Business plan description
  
  // ========== MENTOR SPECIFIC FIELDS ==========
  expertiseAreas: string[];           // Areas of expertise
  mentorHelpType: string[];           // How mentor wants to help
  availability: string;               // When mentor is available
  maxMentees: string;                 // Maximum number of mentees
  chargeType: string;                 // Free/Paid mentor
  targetMentees: string[];            // Type of entrepreneurs to mentor
  mentorImpact: string[];             // Impact goals as mentor
  
  // ========== INVESTOR SPECIFIC FIELDS ==========
  investorType: string;               // Type of investor
  investmentRange: string;            // Typical investment amount
  investmentCriteria: string[];       // What investor looks for
  extraOfferings: string[];           // Additional offerings besides funding
  businessStagePreference: string;    // Preferred business stage
  investmentImpact: string[];         // Impact goals as investor
  
  // ========== SOURCING PARTNER SPECIFIC FIELDS ==========
  sourcingProducts: string[];         // Products/services sourced
  supplierCount: string;              // Number of suppliers
  coverageAreas: string[];            // Areas covered
  feeStructure: string;               // How they charge
  targetBusinesses: string[];         // Types of businesses helped
}

const initialState: BusinessState = {
  // Step 1: Business Type Selection
  businessTypes: [],
  selectedBusinessTypeIds: [],
  
  // Step 2: Business Description
  businessName: '',
  businessDescription: '',
  businessYears: '',
  ideaDescription: '',
  keyFeatures: '',
  
  // Step 3: Media Upload
  ImageorVideo: null,
  targetAudience: '',
  
  // Step 4: Team Information
  teamSize: '',
  teamDescription: '',
  shortTermGoals: '',
  longTermGoals: '',
  successMetrics: '',
  
  // Step 5: Customer Acquisition
  projectStage: '',
  customerChannel: '',
  portfolioLink: '',
  
  // Step 6: Growth & Support
  businessGrowthNeeds: [],
  businessGrowthLabels: [],
  customGrowthNeed: '',
  whatAchieve: '',
  whatAchieveList: [],
  whatAchieveLabels: [],
  
  // Step 7: Employment Potential
  employmentPotential: '',
  initialTeam: '',
  futureJobs: '',
  requiredSkills: '',
  
  // Step 8: Experience & Background
  hasExperience: null,
  experienceDetails: '',
  yearsOfExp: '',
  teamExperience: '',
  
  // Step 9: Community Impact & Location
  supportNeeded: [],
  supportDetails: '',
  investmentRequired: '',
  operateFrom: '',
  customLocation: '',
  city: '',
  
  // Step 10: Financial Information
  monthlyEarnings: '',
  businessPlan: '',
  
  // Mentor Specific
  expertiseAreas: [],
  mentorHelpType: [],
  availability: '',
  maxMentees: '',
  chargeType: '',
  targetMentees: [],
  mentorImpact: [],
  
  // Investor Specific
  investorType: '',
  investmentRange: '',
  investmentCriteria: [],
  extraOfferings: [],
  businessStagePreference: '',
  investmentImpact: [],
  
  // Sourcing Partner Specific
  sourcingProducts: [],
  supplierCount: '',
  coverageAreas: [],
  feeStructure: '',
  targetBusinesses: [],
};

const businessSlice = createSlice({
  name: 'business',
  initialState,
  reducers: {
    updateBusinessData: (state, action: PayloadAction<Partial<BusinessState>>) => {
      return { ...state, ...action.payload };
    },
    resetBusinessData: () => initialState,
    clearField: (state, action: PayloadAction<keyof BusinessState>) => {
      delete state[action.payload];
    },
  },
});

export const { updateBusinessData, resetBusinessData, clearField } = businessSlice.actions;
export default businessSlice.reducer;