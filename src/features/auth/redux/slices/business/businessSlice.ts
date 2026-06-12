// features/business/businessSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { BusinessFormData } from '../../../types/business.types';

const initialState: BusinessFormData = {
  // Step 1
  businessTypes: [],
  selectedBusinessTypeIds: [],
  yourIdea: '',

  // Step 2
  businessName: '',
  businessDescription: '',
  businessYears: '',
  ideaDescription: '',
  keyFeatures: '',

  // Step 3
  ImageorVideo: null,
  targetAudience: '',

  // Step 4
  teamSize: '',
  shortTermGoals: '',
  longTermGoals: '',
  successMetrics: '',

  // Step 5
  projectStage: '',
  portfolioLink: '',

  // Step 6
  businessGrowthNeeds: [],
  businessGrowthLabels: [],
  customGrowthNeed: '',
  operateFrom: '',
  customLocation: '',
  city: '',

  // Step 7
  employmentPotential: '',
  initialTeam: '',
  futureJobs: '',
  requiredSkills: '',

  // Step 8
  whatAchieve: '',
  whatAchieveList: [],
  whatAchieveLabels: [],
  hasExperience: null,
  experienceDetails: '',
  yearsOfExp: '',
  teamExperience: '',

  // Step 9
  supportNeeded: [],
  supportDetails: '',
  investmentRequired: '',

  // Step 10
  monthlyEarnings: '',
};

const businessSlice = createSlice({
  name: 'business',
  initialState,
  reducers: {
    updateBusinessData: (state, action: PayloadAction<Partial<BusinessFormData>>) => {
      return { ...state, ...action.payload };
    },
    resetBusinessData: () => initialState,
    clearField: (state, action: PayloadAction<keyof BusinessFormData>) => {
      delete state[action.payload];
    },
  },
});

export const { updateBusinessData, resetBusinessData, clearField } = businessSlice.actions;
export default businessSlice.reducer;