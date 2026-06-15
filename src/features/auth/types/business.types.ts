// // types/business.types.ts
// export interface MediaObject {
//   uri: string;
//   type: string;
//   name: string;
//   width?: number;
//   height?: number;
//   size?: number;
//   duration?: number; // Add duration property
//   mediaType?: 'image' | 'video'; // Add mediaType property
// }
// // types/business.types.ts
// export interface BusinessFormData {
//   // Step 1
//   businessTypes: string[];
//   selectedBusinessTypeIds: string[];
//   yourIdea: string;

//   // Step 2
//   businessName: string;
//   businessDescription: string;
//   businessYears: string;
//   ideaDescription: string;
//   keyFeatures: string;

//   // Step 3
//   ImageorVideo: MediaObject | null;
//   targetAudience: string;

//   // Step 4 - Add this
//   teamSize: string;
//   shortTermGoals:string;
//   longTermGoals:string;
//   successMetrics:string;

//   // Step 5
//   businessGrowthNeeds?: string[];
//   businessGrowthLabels?: string[];
//   customGrowthNeed?: string;
//   projectStage: string;
//   portfolioLink: string;

//   // Step 6
//   operateFrom: string;
//   customLocation: string;
//   city: string;

//   // Step 7
//   employmentPotential:string;
//   initialTeam: string;
//   futureJobs: string;
//   requiredSkills: string;
  

//   // Step 8
//     whatAchieve: string;
//   hasExperience: boolean | null;
//   experienceDetails: string;
//   yearsOfExp: string;
//   teamExperience: string;

//    whatAchieveList?: string[];
//   whatAchieveLabels?: string[];

//   // Step 9
//   supportNeeded: string[];
//   supportDetails: string;
//   investmentRequired: string;
//   /// step 10 
//    monthlyEarnings: string;
// }

// export interface StepProps {
//   data: BusinessFormData;
//   onChange: (newData: Partial<BusinessFormData>) => void;
// }




// types/business.types.ts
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

export interface BusinessFormData {
  // Step 1
  businessTypes: string[];
  selectedBusinessTypeIds: string[];
  yourIdea: string;
  
  // Step 2
  businessName: string;
  businessDescription: string;
  businessYears: string;
  ideaDescription: string;
  keyFeatures: string;
  
  // Step 3
  ImageorVideo: MediaObject | null;
  targetAudience: string;
  
  // Step 4
  teamSize: string;
  shortTermGoals: string;
  longTermGoals: string;
  successMetrics: string;
  
  // Step 5
  projectStage: string;
  portfolioLink: string;
  
  // Step 6
  businessGrowthNeeds: string[];
  businessGrowthLabels: string[];
  customGrowthNeed: string;
  operateFrom: string;
  customLocation: string;
  city: string;
  
  // Step 7
  employmentPotential: string;
  initialTeam: string;
  futureJobs: string;
  requiredSkills: string;
  
  // Step 8
  whatAchieve: string;
  whatAchieveList: string[];
  whatAchieveLabels: string[];
  hasExperience: boolean | null;
  experienceDetails: string;
  yearsOfExp: string;
  teamExperience: string;
  
  // Step 9
  supportNeeded: string[];
  supportDetails: string;
  investmentRequired: string;
  
  // Step 10
  monthlyEarnings: string;

   businessPlan?: string;
}

export interface StepProps {
  data: BusinessFormData;
  onChange: (newData: Partial<BusinessFormData>) => void;
  contentData:any;
}