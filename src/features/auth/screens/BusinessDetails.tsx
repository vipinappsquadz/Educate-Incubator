// // BusinessDetails.tsx
// import { StyleSheet, View, Alert } from 'react-native';
// import React, { useState } from 'react';
// import StepWrapper from '../components/BusinessDetailsCompo/StepWrapper';

// // Import all steps
// import Step1_YourIdea from '../components/BusinessDetailsCompo/Step1_YourIdea';
// import Step2_DescribeIdea from '../components/BusinessDetailsCompo/Step2_DescribeIdea';
// import Step3_HowIdeaHelp from '../components/BusinessDetailsCompo/Step3_HowIdeaHelp';
// import Step4_WhatAchieve from '../components/BusinessDetailsCompo/Step4_WhatAchieve';
// import Step5_ShowWork from '../components/BusinessDetailsCompo/Step5_ShowWork';
// import Step6_OperateFrom from '../components/BusinessDetailsCompo/Step6_OperateFrom';
// import Step7_EmploymentPotential from '../components/BusinessDetailsCompo/Step7_EmploymentPotential';
// import Step8_AnyExp from '../components/BusinessDetailsCompo/Step8_AnyExp';
// import Step9_Support from '../components/BusinessDetailsCompo/Step9_Support';
// import Step10_MonthlyEarnings from '../components/BusinessDetailsCompo/Step10_MonthlyEarnings';
// import Step11_ReviewInfo from '../components/BusinessDetailsCompo/Step11_ReviewInfo';
// import { BusinessFormData } from '../types/business.types';
// import { NativeStackScreenProps } from '@react-navigation/native-stack';
// import { AuthStackParamList } from '../../../app/navigation/types';
// import { globalStyles } from '../../../shared/ui/styles/globalStyles';

// type NavigationProps = NativeStackScreenProps<
//   AuthStackParamList,
//   'BusinessDetails'
// >;

// const BusinessDetails = ({ navigation }: NavigationProps) => {
//   const [currentStep, setCurrentStep] = useState<number>(1);
//   const [formData, setFormData] = useState<BusinessFormData>({
//     // Step 1
//     businessTypes: [],
//     selectedBusinessTypeIds: [],
//     yourIdea: '',

//     // Step 2
//     businessName: '',
//     businessDescription: '',
//     businessYears: '',
//     ideaDescription: '',
//     keyFeatures: '',

//     // Step 3
//     ImageorVideo: null,
//     targetAudience: '',

//     // Step 4
//     teamSize: '',
//     shortTermGoals: '',
//     longTermGoals: '',
//     successMetrics: '',

//     // Step 5
//     projectStage: '',
//     portfolioLink: '',

//     // Step 6
//     businessGrowthNeeds: [],
//     businessGrowthLabels: [],
//     customGrowthNeed: '',
//     operateFrom: '',
//     customLocation: '',
//     city: '',

//     // Step 7
//     employmentPotential: '',
//     initialTeam: '',
//     futureJobs: '',
//     requiredSkills: '',

//     // Step 8
//     whatAchieve: '',
//     whatAchieveList: [],
//     whatAchieveLabels: [],
//     hasExperience: null,
//     experienceDetails: '',
//     yearsOfExp: '',
//     teamExperience: '',

//     // Step 9
//     supportNeeded: [],
//     supportDetails: '',
//     investmentRequired: '',

//     // Step 10 - New field
//     monthlyEarnings: '',
//   });

//   const totalSteps = 11; // Changed from 10 to 11

//   const updateFormData = (newData: Partial<BusinessFormData>): void => {
//     setFormData(prev => ({ ...prev, ...newData }));
//   };

//   const handleNext = (): void => {
//     if (!validateCurrentStep()) {
//       Alert.alert(
//         'Missing Information',
//         'Please fill in all required fields before continuing.',
//       );
//       return;
//     }

//     if (currentStep < totalSteps) {
//       setCurrentStep(prev => prev + 1);
//     } else {
//       handleSubmit();
//     }
//   };

//   const handleBack = (): void => {
//     if (currentStep > 1) {
//       setCurrentStep(prev => prev - 1);
//     }
//   };

//   const handleSkip = (): void => {
//     Alert.alert(
//       'Skip Step',
//       'Are you sure you want to skip this step? You can come back later.',
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Skip',
//           onPress: () => {
//             if (currentStep < totalSteps) {
//               setCurrentStep(prev => prev + 1);
//             }
//           },
//         },
//       ],
//     );
//   };

//   const validateCurrentStep = (): boolean => {
//     switch (currentStep) {
//       case 1:
//         return (formData.selectedBusinessTypeIds?.length || 0) > 0;
//       case 2:
//         return (formData.businessDescription?.trim().length || 0) > 0;
//       case 3:
//         return formData.ImageorVideo !== null && formData.ImageorVideo?.uri !== undefined;
//       case 4:
//         return (formData.teamSize?.trim().length || 0) > 0;
//       case 5:
//         return (formData.projectStage?.trim().length || 0) > 0;
//       case 6:
//         return (formData.businessGrowthNeeds?.length || 0) > 0 ||
//                (formData.customGrowthNeed?.trim().length || 0) > 0;
//       case 7:
//         return (formData.employmentPotential?.trim().length || 0) > 0;
//       case 8:
//         return (formData.whatAchieve?.trim().length || 0) > 0;
//       case 9:
//         return true; // Optional step
//       case 10:
//         return (formData.monthlyEarnings?.trim().length || 0) > 0; // Validate earnings
//       case 11:
//         return true; // Review step
//       default:
//         return true;
//     }
//   };

//   const handleSubmit = async (): Promise<void> => {
//     console.log('Final Form Data:', formData);

//     const submissionData = {
//       businessTypes: formData.businessTypes,
//       businessTypeIds: formData.selectedBusinessTypeIds,
//       businessName: formData.businessName,
//       businessDescription: formData.businessDescription,
//       businessYears: formData.businessYears,
//       ideaDescription: formData.ideaDescription,
//       keyFeatures: formData.keyFeatures,
//       howItHelps: formData.howItHelps,
//       targetAudience: formData.targetAudience,
//       shortTermGoals: formData.shortTermGoals,
//       longTermGoals: formData.longTermGoals,
//       successMetrics: formData.successMetrics,
//       projectStage: formData.projectStage,
//       portfolioLink: formData.portfolioLink,
//       monthlyEarnings: formData.monthlyEarnings, // Add this
//       location: {
//         country: formData.operateFrom === 'Other'
//           ? formData.customLocation
//           : formData.operateFrom,
//         city: formData.city,
//       },
//       employmentPotential: {
//         initialTeam: formData.initialTeam,
//         futureJobs: formData.futureJobs,
//         requiredSkills: formData.requiredSkills,
//       },
//       experience: {
//         hasExperience: formData.hasExperience,
//         details: formData.experienceDetails,
//         years: formData.yearsOfExp,
//         teamExperience: formData.teamExperience,
//       },
//       support: {
//         types: formData.supportNeeded,
//         details: formData.supportDetails,
//         investmentRequired: formData.investmentRequired,
//       },
//     };

//     console.log('Submission Data:', submissionData);

//     Alert.alert(
//       'Success',
//       'Your business details have been submitted successfully! We will review and contact you soon.',
//       [{ text: 'OK', onPress: () => navigation.goBack() }],
//     );
//   };

//   const renderStep = (): JSX.Element => {
//     switch (currentStep) {
//       case 1:
//         return <Step1_YourIdea data={formData} onChange={updateFormData} />;
//       case 2:
//         return <Step2_DescribeIdea data={formData} onChange={updateFormData} />;
//       case 3:
//         return <Step3_HowIdeaHelp data={formData} onChange={updateFormData} />;
//       case 4:
//         return <Step4_WhatAchieve data={formData} onChange={updateFormData} />;
//       case 5:
//         return <Step5_ShowWork data={formData} onChange={updateFormData} />;
//       case 6:
//         return <Step6_OperateFrom data={formData} onChange={updateFormData} />;
//       case 7:
//         return <Step7_EmploymentPotential data={formData} onChange={updateFormData} />;
//       case 8:
//         return <Step8_AnyExp data={formData} onChange={updateFormData} />;
//       case 9:
//         return <Step9_Support data={formData} onChange={updateFormData} />;
//       case 10:
//         return <Step10_MonthlyEarnings data={formData} onChange={updateFormData} />;
//       case 11:
//         return <Step11_ReviewInfo data={formData} onChange={updateFormData} />;
//       default:
//         return <Step1_YourIdea data={formData} onChange={updateFormData} />;
//     }
//   };

//   return (
//     <View style={globalStyles.container}>
//       <StepWrapper
//         stepNumber={currentStep}
//         totalSteps={totalSteps}
//         navigation={navigation}
//         onNext={handleNext}
//         onBack={handleBack}
//         onSkip={handleSkip}
//         isFirstStep={currentStep === 1}
//         isLastStep={currentStep === totalSteps}
//         canSkip={
//           currentStep !== 1 && currentStep !== totalSteps && currentStep !== 11
//         }
//       >
//         {renderStep()}
//       </StepWrapper>
//     </View>
//   );
// };

// export default BusinessDetails;




// BusinessDetails.tsx
import { StyleSheet, View, Alert, Text } from 'react-native';
import React, { useEffect, useState } from 'react';
import StepWrapper from '../components/BusinessDetailsCompo/StepWrapper';
import DynamicStepRenderer from '../components/BusinessDetailsCompo/DynamicStepRenderer';
import { useAppDispatch,useAppSelector } from '../../../app/hooks/useAppDispatch';
import { updateBusinessData } from '../redux/slices/business/businessSlice';
import { nextStep,previousStep } from '../redux/slices/steps/stepsSlice';
import { RootState } from '../../../app/redux/store/store';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../../app/navigation/types';
import { globalStyles } from '../../../shared/ui/styles/globalStyles';

type NavigationProps = NativeStackScreenProps<
  AuthStackParamList,
  'BusinessDetails'
>;

const BusinessDetails = ({ navigation }: NavigationProps) => {
  const dispatch = useAppDispatch();
  
  // Get state from Redux
  const formData = useAppSelector((state: RootState) => state.business);
  const currentStep = useAppSelector((state: RootState) => state.steps.currentStep);
  const stepList = useAppSelector((state: RootState) => state.steps.stepList);
  const totalSteps = useAppSelector((state: RootState) => state.steps.totalSteps);
  
  const [currentStepConfig, setCurrentStepConfig] = useState<any>(null);

  // Update current step config when step changes
  useEffect(() => {
    if (stepList && stepList.length > 0 && stepList[currentStep - 1]) {
      setCurrentStepConfig(stepList[currentStep - 1]);
    }
  }, [currentStep, stepList]);

  const updateFormData = (newData: Partial<any>): void => {
    dispatch(updateBusinessData(newData));
  };

  const handleNext = (): void => {
    if (!validateCurrentStep()) {
      Alert.alert(
        'Missing Information',
        'Please fill in all required fields before continuing.',
      );
      return;
    }
    dispatch(nextStep());
  };

  const handleBack = (): void => {
    dispatch(previousStep());
  };

  const handleSkip = (): void => {
    Alert.alert(
      'Skip Step',
      'Are you sure you want to skip this step? You can come back later.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Skip',
          onPress: () => {
            dispatch(nextStep());
          },
        },
      ],
    );
  };

  const validateCurrentStep = (): boolean => {
    if (!currentStepConfig) return true;
    
    // Skip validation if step is not required
    if (!currentStepConfig.isRequired) return true;
    
    const componentName = currentStepConfig.component;
    
    switch (componentName) {
      case 'Step1_YourIdea':
        return (formData.selectedBusinessTypeIds?.length || 0) > 0;
      case 'Step2_DescribeIdea':
        return (formData.businessDescription?.trim().length || 0) > 0;
      case 'Step3_HowIdeaHelp':
        return formData.ImageorVideo !== null && formData.ImageorVideo?.uri !== undefined;
      case 'Step4_WhatAchieve':
        return (formData.teamSize?.trim().length || 0) > 0;
      case 'Step5_ShowWork':
        return (formData.projectStage?.trim().length || 0) > 0;
      case 'Step6_OperateFrom':
        return (formData.businessGrowthNeeds?.length || 0) > 0 || 
               (formData.customGrowthNeed?.trim().length || 0) > 0;
      case 'Step7_EmploymentPotential':
        return (formData.employmentPotential?.trim().length || 0) > 0;
      case 'Step8_AnyExp':
        return (formData.whatAchieve?.trim().length || 0) > 0;
      case 'Step9_Support':
        return true;
      case 'Step10_MonthlyEarnings':
        return (formData.monthlyEarnings?.trim().length || 0) > 0;
      case 'Step11_ReviewInfo':
        return true;
      default:
        return true;
    }
  };

  const handleSubmit = async (): Promise<void> => {
    console.log('Final Form Data:', formData);
    
    Alert.alert(
      'Success',
      'Your details have been submitted successfully!',
      [{ text: 'OK', onPress: () => navigation.goBack() }],
    );
  };

  if (!currentStepConfig) {
    return (
      <View style={globalStyles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={globalStyles.container}>
      <StepWrapper
        stepNumber={currentStep}
        totalSteps={totalSteps}
        navigation={navigation}
        onNext={handleNext}
        onBack={handleBack}
        onSkip={handleSkip}
        isFirstStep={currentStep === 1}
        isLastStep={currentStep === totalSteps}
        canSkip={!currentStepConfig?.isRequired}
        stepTitle={currentStepConfig?.title}
        stepSubtitle={currentStepConfig?.subtitle}
      >
        <DynamicStepRenderer
          componentName={currentStepConfig.component}
          data={formData}
          onChange={updateFormData}
        />
      </StepWrapper>
    </View>
  );
};

export default BusinessDetails;