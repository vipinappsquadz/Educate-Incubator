// types/business.types.ts
export interface BusinessFormData {
  // Step 1
  yourIdea: string;
  // Step 2
  ideaDescription: string;
  keyFeatures: string;
  // Step 3
  howItHelps: string;
  targetAudience: string;
  // Step 4
  shortTermGoals: string;
  longTermGoals: string;
  successMetrics: string;
  // Step 5
  projectStage: string;
  portfolioLink: string;
  // Step 6
  operateFrom: string;
  customLocation: string;
  city: string;
  // Step 7
  initialTeam: string;
  futureJobs: string;
  requiredSkills: string;
  // Step 8
  hasExperience: boolean | null;
  experienceDetails: string;
  yearsOfExp: string;
  teamExperience: string;
  // Step 9
  supportNeeded: string[];
  supportDetails: string;
  investmentRequired: string;
}

export interface StepProps {
  data: BusinessFormData;
  onChange: (newData: Partial<BusinessFormData>) => void;
}