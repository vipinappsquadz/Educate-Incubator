// import { StyleSheet, View, Alert, Text } from 'react-native';
// import React, { useEffect, useState } from 'react';
// import StepWrapper from '../components/BusinessDetailsCompo/StepWrapper';
// import DynamicStepRenderer from '../components/BusinessDetailsCompo/DynamicStepRenderer';
// import {
//   useAppDispatch,
//   useAppSelector,
// } from '../../../app/hooks/useAppDispatch';
// import { updateBusinessData } from '../redux/slices/business/businessSlice';
// import { nextStep, previousStep } from '../redux/slices/steps/stepsSlice';
// import { RootState } from '../../../app/redux/store/store';
// import { NativeStackScreenProps } from '@react-navigation/native-stack';
// import { AuthStackParamList } from '../../../app/navigation/types';
// import { globalStyles } from '../../../shared/ui/styles/globalStyles';

// type NavigationProps = NativeStackScreenProps<
//   AuthStackParamList,
//   'BusinessDetails'
// >;

// const BusinessDetails = ({ navigation }: NavigationProps) => {
//   const dispatch = useAppDispatch();

//   // Get state from Redux
//   const formData = useAppSelector((state: RootState) => state.business);
//   const currentStep = useAppSelector(
//     (state: RootState) => state.steps.currentStep,
//   );
//   const stepList = useAppSelector((state: RootState) => state.steps.stepList);
//   const totalSteps = useAppSelector(
//     (state: RootState) => state.steps.totalSteps,
//   );

//   const [currentStepConfig, setCurrentStepConfig] = useState<any>(null);

//   // Update current step config when step changes
//   useEffect(() => {
//     if (stepList && stepList.length > 0 && stepList[currentStep - 1]) {
//       setCurrentStepConfig(stepList[currentStep - 1]);
//     }
//   }, [currentStep, stepList]);

//   const updateFormData = (newData: Partial<any>): void => {
//     dispatch(updateBusinessData(newData));
//   };

//   const handleNext = (): void => {
//     // if (!validateCurrentStep()) {
//     //   Alert.alert(
//     //     'Missing Information',
//     //     'Please fill in all required fields before continuing.',
//     //   );
//     //   return;
//     // }
//     dispatch(nextStep());
//   };

//   const handleBack = (): void => {
//     dispatch(previousStep());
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
//             dispatch(nextStep());
//           },
//         },
//       ],
//     );
//   };

//   const validateCurrentStep = (): boolean => {
//     if (!currentStepConfig) return true;

//     // Skip validation if step is not required
//     if (!currentStepConfig.isRequired) return true;

//     const componentName = currentStepConfig.component;

//     switch (componentName) {
//       case 'Step1_YourIdea':
//         return (formData.selectedBusinessTypeIds?.length || 0) > 0;
//       case 'Step2_DescribeIdea':
//         return (formData.businessDescription?.trim().length || 0) > 0;
//       case 'Step3_HowIdeaHelp':
//         return (
//           formData.ImageorVideo !== null &&
//           formData.ImageorVideo?.uri !== undefined
//         );
//       case 'Step4_WhatAchieve':
//         return (formData.teamSize?.trim().length || 0) > 0;
//       case 'Step5_ShowWork':
//         return (formData.projectStage?.trim().length || 0) > 0;
//       case 'Step6_OperateFrom':
//         return (
//           (formData.businessGrowthNeeds?.length || 0) > 0 ||
//           (formData.customGrowthNeed?.trim().length || 0) > 0
//         );
//       case 'Step7_EmploymentPotential':
//         return (formData.employmentPotential?.trim().length || 0) > 0;
//       case 'Step8_AnyExp':
//         return (formData.whatAchieve?.trim().length || 0) > 0;
//       case 'Step9_Support':
//         return true;
//       case 'Step10_MonthlyEarnings':
//         return (formData.monthlyEarnings?.trim().length || 0) > 0;
//       case 'Step13_AnyExp':
//         return (formData.monthlyEarnings?.trim().length || 0) > 0;
//       case 'Step11_ReviewInfo':
//         return true;
//       default:
//         return true;
//     }
//   };

//   const handleSubmit = async (): Promise<void> => {
//     console.log('Final Form Data:', formData);

//     Alert.alert('Success', 'Your details have been submitted successfully!', [
//       { text: 'OK', onPress: () => navigation.goBack() },
//     ]);
//   };

//   if (!currentStepConfig) {
//     return (
//       <View style={globalStyles.container}>
//         <Text>Loading...</Text>
//       </View>
//     );
//   }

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
//         canSkip={!currentStepConfig?.isRequired}
//         stepTitle={currentStepConfig?.title}
//         stepSubtitle={currentStepConfig?.subtitle}
//       >
//         <DynamicStepRenderer
//           componentName={currentStepConfig?.component}
//           data={formData}
//           onChange={updateFormData}
//           contentData={currentStepConfig?.data}
//         />
//       </StepWrapper>
//     </View>
//   );
// };

// export default BusinessDetails;



// BusinessDetails.tsx (Complete version)
// import { StyleSheet, View, Alert, Text } from 'react-native';
// import React, { useEffect, useState } from 'react';
// import StepWrapper from '../components/BusinessDetailsCompo/StepWrapper';
// import DynamicStepRenderer from '../components/BusinessDetailsCompo/DynamicStepRenderer';
// import {
//   useAppDispatch,
//   useAppSelector,
// } from '../../../app/hooks/useAppDispatch';
// import {
//   updateBusinessData,
//   resetBusinessData,
// } from '../redux/slices/business/businessSlice';
// import {
//   nextStep,
//   previousStep,
//   resetSteps,
// } from '../redux/slices/steps/stepsSlice';
// import { RootState } from '../../../app/redux/store/store';
// import { NativeStackScreenProps } from '@react-navigation/native-stack';
// import { AuthStackParamList } from '../../../app/navigation/types';
// import { globalStyles } from '../../../shared/ui/styles/globalStyles';
// import { setRole } from '../redux/slices/role/roleSlice';
// import { useOffline } from '../../../app/hooks/Offline/useOffline';

// type NavigationProps = NativeStackScreenProps<
//   AuthStackParamList,
//   'BusinessDetails'
// >;

// const BusinessDetails = ({ navigation, route }: NavigationProps) => {
//   const dispatch = useAppDispatch();
//   const userRoleFromParams = route?.params?.userRole;

//   const { isOnline, saveOffline, pendingCount, getOffline } = useOffline();

//   console.log('dddddd', getOffline);

//   // Get state from Redux
//   const formData = useAppSelector((state: RootState) => state.business);
//   const currentStep = useAppSelector(
//     (state: RootState) => state.steps.currentStep,
//   );
//   const stepList = useAppSelector((state: RootState) => state.steps.stepList);
//   const totalSteps = useAppSelector(
//     (state: RootState) => state.steps.totalSteps,
//   );
//   const userRole = useAppSelector((state: RootState) => state.role.userRole);

//   const [currentStepConfig, setCurrentStepConfig] = useState<any>(null);

//   // Set role if passed from params
//   useEffect(() => {
//     if (userRoleFromParams && !userRole) {
//       dispatch(setRole(userRoleFromParams));
//     }
//   }, [userRoleFromParams, userRole]);

//   // Update current step config when step changes
//   useEffect(() => {
//     if (stepList && stepList.length > 0 && stepList[currentStep - 1]) {
//       setCurrentStepConfig(stepList[currentStep - 1]);
//     }
//   }, [currentStep, stepList]);

//   const updateFormData = (newData: Partial<any>): void => {
//     dispatch(updateBusinessData(newData));
//   };

//   const handleNext = (): void => {
//     if (!validateCurrentStep()) {
//       Alert.alert(
//         'Missing Information',
//         'Please fill in all required fields before continuing.',
//       );
//       return;
//     }

//     if (currentStep === totalSteps) {
//       handleSubmit();
//     } else {
//       dispatch(nextStep());
//     }
//   };

//   const handleBack = (): void => {
//     dispatch(previousStep());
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
//             dispatch(nextStep());
//           },
//         },
//       ],
//     );
//   };

//   // BusinessDetails.tsx - Updated validation switch
//   const validateCurrentStep = (): boolean => {
//     if (!currentStepConfig) return true;
//     if (!currentStepConfig.isRequired) return true;

//     const componentName = currentStepConfig.component;

//     switch (componentName) {
//       // ========== Step 1 ==========
//       case 'Step1_YourIdea':
//         return (formData.selectedBusinessTypeIds?.length || 0) > 0;

//       // ========== Step 2 ==========
//       case 'Step2_DescribeIdea':
//         return (formData.businessDescription?.trim().length || 0) > 0;

//       // ========== Step 3 ==========
//       case 'Step3_HowIdeaHelp':
//         return (
//           formData.ImageorVideo !== null &&
//           formData.ImageorVideo?.uri !== undefined
//         );

//       // ========== Step 4 ==========
//       case 'Step4_WhatAchieve':
//         // For New Entrepreneur: support needs
//         // For Small Business Owner: team size
//         return (
//           (formData.teamSize?.trim().length || 0) > 0 ||
//           (formData.businessGrowthNeeds?.length || 0) > 0
//         );

//       // ========== Step 5 ==========
//       case 'Step5_ShowWork':
//         return (formData.projectStage?.trim().length || 0) > 0;

//       // ========== Step 6 ==========
//       case 'Step6_OperateFrom':
//         return (
//           (formData.businessGrowthNeeds?.length || 0) > 0 ||
//           (formData.customGrowthNeed?.trim().length || 0) > 0 ||
//           (formData.whatAchieve?.trim().length || 0) > 0
//         );

//       // ========== Step 7 ==========
//       case 'Step7_EmploymentPotential':
//         return (formData.employmentPotential?.trim().length || 0) > 0;

//       // ========== Step 8 ==========
//       case 'Step8_AnyExp':
//         // For experience step
//         return (
//           (formData.businessYears?.trim().length || 0) > 0 ||
//           (formData.whatAchieve?.trim().length || 0) > 0
//         );

//       // ========== Step 9 ==========
//       case 'Step9_Support':
//         // Optional step - no validation needed
//         return true;

//       // ========== Step 10 ==========
//       case 'Step10_MonthlyEarnings':
//         return (formData.monthlyEarnings?.trim().length || 0) > 0;

//       // ========== Step 13 (Experience for other roles) ==========
//       case 'Step13_AnyExp':
//         return (
//           (formData.businessYears?.trim().length || 0) > 0 ||
//           (formData.experienceDetails?.trim().length || 0) > 0
//         );

//       // ========== Step 11: Review ==========
//       case 'Step11_ReviewInfo':
//         return true;

//       default:
//         return true;
//     }
//   };

//   // BusinessDetails.tsx - Updated handleSubmit
//   const handleSubmit = async (): Promise<void> => {
//     const submissionData = {
//       // Role info
//       role: userRole,

//       // Step 1: Business Type
//       businessTypes: formData.businessTypes,
//       selectedBusinessTypeIds: formData.selectedBusinessTypeIds,

//       // Step 2: Business Description
//       businessName: formData.businessName,
//       businessDescription: formData.businessDescription,
//       businessYears: formData.businessYears,
//       ideaDescription: formData.ideaDescription,
//       keyFeatures: formData.keyFeatures,

//       // Step 3: Media
//       ImageorVideo: formData.ImageorVideo,

//       // Step 4: Team
//       teamSize: formData.teamSize,
//       teamDescription: formData.teamDescription,
//       shortTermGoals: formData.shortTermGoals,
//       longTermGoals: formData.longTermGoals,

//       // Step 5: Customer Acquisition
//       projectStage: formData.projectStage,
//       customerChannel: formData.customerChannel,
//       portfolioLink: formData.portfolioLink,

//       // Step 6: Growth
//       businessGrowthNeeds: formData.businessGrowthNeeds,
//       businessGrowthLabels: formData.businessGrowthLabels,
//       customGrowthNeed: formData.customGrowthNeed,
//       whatAchieve: formData.whatAchieve,

//       // Step 7: Employment
//       employmentPotential: formData.employmentPotential,
//       initialTeam: formData.initialTeam,
//       futureJobs: formData.futureJobs,
//       requiredSkills: formData.requiredSkills,

//       // Step 8: Experience
//       hasExperience: formData.hasExperience,
//       experienceDetails: formData.experienceDetails,
//       yearsOfExp: formData.yearsOfExp,
//       teamExperience: formData.teamExperience,

//       // Step 9: Support & Location
//       supportNeeded: formData.supportNeeded,
//       supportDetails: formData.supportDetails,
//       investmentRequired: formData.investmentRequired,
//       operateFrom: formData.operateFrom,
//       customLocation: formData.customLocation,
//       city: formData.city,

//       // Step 10: Financial
//       monthlyEarnings: formData.monthlyEarnings,
//       businessPlan: formData.businessPlan,

//       // Mentor specific
//       expertiseAreas: formData.expertiseAreas,
//       mentorHelpType: formData.mentorHelpType,
//       availability: formData.availability,
//       maxMentees: formData.maxMentees,
//       chargeType: formData.chargeType,
//       targetMentees: formData.targetMentees,
//       mentorImpact: formData.mentorImpact,

//       // Investor specific
//       investorType: formData.investorType,
//       investmentRange: formData.investmentRange,
//       investmentCriteria: formData.investmentCriteria,
//       extraOfferings: formData.extraOfferings,
//       businessStagePreference: formData.businessStagePreference,
//       investmentImpact: formData.investmentImpact,

//       // Sourcing Partner specific
//       sourcingProducts: formData.sourcingProducts,
//       supplierCount: formData.supplierCount,
//       coverageAreas: formData.coverageAreas,
//       feeStructure: formData.feeStructure,
//       targetBusinesses: formData.targetBusinesses,
//     };

//     console.log('Final Form Data:', submissionData);
//     // ... submit to API
//   };

//   if (!currentStepConfig) {
//     return (
//       <View style={globalStyles.container}>
//         <Text>Loading...</Text>
//       </View>
//     );
//   }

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
//         canSkip={!currentStepConfig?.isRequired}
//         stepTitle={currentStepConfig?.title}
//         stepSubtitle={currentStepConfig?.subtitle}
//       >
//         <DynamicStepRenderer
//           componentName={currentStepConfig?.component}
//           data={formData}
//           onChange={updateFormData}
//           contentData={currentStepConfig?.data}
//         />
//       </StepWrapper>
//     </View>
//   );
// };

// export default BusinessDetails;







// BusinessDetails.tsx (Complete offline integration)
import { StyleSheet, View, Alert, Text, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import StepWrapper from '../components/BusinessDetailsCompo/StepWrapper';
import DynamicStepRenderer from '../components/BusinessDetailsCompo/DynamicStepRenderer';
import {
  useAppDispatch,
  useAppSelector,
} from '../../../app/hooks/useAppDispatch';
import {
  updateBusinessData,
  resetBusinessData,
} from '../redux/slices/business/businessSlice';
import {
  nextStep,
  previousStep,
  resetSteps,
} from '../redux/slices/steps/stepsSlice';
import { RootState } from '../../../app/redux/store/store';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../../app/navigation/types';
import { globalStyles } from '../../../shared/ui/styles/globalStyles';
import { setRole } from '../redux/slices/role/roleSlice';
import { useOffline } from '../../../app/hooks/Offline/useOffline';
import RealmService from '../../../database/RealmService';

type NavigationProps = NativeStackScreenProps<
  AuthStackParamList,
  'BusinessDetails'
>;

const BusinessDetails = ({ navigation, route }: NavigationProps) => {
  const dispatch = useAppDispatch();
  const userRoleFromParams = route?.params?.userRole;
  const userId = route?.params?.userId || userRoleFromParams || 'default_user';
  
  const { isOnline, saveOffline, getOffline, pendingCount } = useOffline();
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // Get state from Redux
  const formData = useAppSelector((state: RootState) => state.business);
  const currentStep = useAppSelector((state: RootState) => state.steps.currentStep);
  const stepList = useAppSelector((state: RootState) => state.steps.stepList);
  const totalSteps = useAppSelector((state: RootState) => state.steps.totalSteps);
  const userRole = useAppSelector((state: RootState) => state.role.userRole);

  const [currentStepConfig, setCurrentStepConfig] = useState<any>(null);

  // Set role if passed from params
  useEffect(() => {
    if (userRoleFromParams && !userRole) {
      dispatch(setRole(userRoleFromParams));
    }
  }, [userRoleFromParams, userRole]);

  // Load offline data when component mounts
  useEffect(() => {
    loadOfflineData();
  }, [userRole]);

  // Auto-save to Realm whenever form data changes
  useEffect(() => {
    if (!isLoading && userRole && Object.keys(formData).length > 0) {
      saveToRealm();
    }
  }, [formData, currentStep]);

  const loadOfflineData = async () => {
    try {
      setIsLoading(true);
      const savedData = await getOffline(userId);

      if (savedData && Object.keys(savedData).length > 0) {
        // Restore saved data to Redux
        dispatch(updateBusinessData(savedData));
        console.log('✅ Offline data loaded from Realm');
      }
    } catch (error) {
      console.error('Error loading offline data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveToRealm = async () => {
    if (isSaving) return;
    
    try {
      setIsSaving(true);
      await saveOffline({
        ...formData,
        userId: userId,
        role: userRole,
        currentStep: currentStep,
        lastSaved: new Date().toISOString(),
      });
    } catch (error) {
      console.error('Error saving to Realm:', error);
    } finally {
      setIsSaving(false);
    }
  };

  // Update current step config when step changes
  useEffect(() => {
    if (stepList && stepList.length > 0 && stepList[currentStep - 1]) {
      setCurrentStepConfig(stepList[currentStep - 1]);
    }
  }, [currentStep, stepList]);

  const updateFormData = (newData: Partial<any>): void => {
    // Update Redux
    dispatch(updateBusinessData(newData));
    
    // Realm auto-save will happen via useEffect
  };

  const handleNext = (): void => {
    if (!validateCurrentStep()) {
      Alert.alert(
        'Missing Information',
        'Please fill in all required fields before continuing.',
      );
      return;
    }

    if (currentStep === totalSteps) {
      handleSubmit();
    } else {
      dispatch(nextStep());
    }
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
        return (formData.teamSize?.trim().length || 0) > 0 ||
               (formData.businessGrowthNeeds?.length || 0) > 0;
      case 'Step5_ShowWork':
        return (formData.projectStage?.trim().length || 0) > 0;
      case 'Step6_OperateFrom':
        return (formData.businessGrowthNeeds?.length || 0) > 0 || 
               (formData.customGrowthNeed?.trim().length || 0) > 0 ||
               (formData.whatAchieve?.trim().length || 0) > 0;
      case 'Step7_EmploymentPotential':
        return (formData.employmentPotential?.trim().length || 0) > 0;
      case 'Step8_AnyExp':
        return (formData.businessYears?.trim().length || 0) > 0 ||
               (formData.whatAchieve?.trim().length || 0) > 0;
      case 'Step9_Support':
        return true;
      case 'Step10_MonthlyEarnings':
        return (formData.monthlyEarnings?.trim().length || 0) > 0;
      case 'Step13_AnyExp':
        return (formData.businessYears?.trim().length || 0) > 0 ||
               (formData.experienceDetails?.trim().length || 0) > 0;
      case 'Step11_ReviewInfo':
        return true;
      default:
        return true;
    }
  };

  const handleSubmit = async (): Promise<void> => {
    const submissionData = {
      role: userRole,
      userId: userId,
      ...formData,
      submittedAt: new Date().toISOString(),
    };

    if (isOnline) {
      // Online: Submit directly to API
      try {
        // Replace with your actual API call
        // const response = await api.submitBusinessDetails(submissionData);
        
        console.log('Submitting online:', submissionData);
        
        Alert.alert(
          'Success',
          'Your details have been submitted successfully!',
          [
            {
              text: 'OK',
              onPress: async () => {
                // Clear local data after successful submission
                await RealmService.deleteBusinessForm(userId);
                dispatch(resetBusinessData());
                dispatch(resetSteps());
                navigation.goBack();
              }
            }
          ],
        );
      } catch (error) {
        console.error('Submission error:', error);
        // If API fails, save to pending sync
        await RealmService.addToPendingSync('submit', submissionData);
        Alert.alert(
          'Warning',
          'Unable to submit. Your data has been saved and will be submitted when online.',
          [{ text: 'OK', onPress: () => navigation.goBack() }]
        );
      }
    } else {
      // Offline: Save to pending sync queue
      await RealmService.addToPendingSync('submit', submissionData);
      Alert.alert(
        'Offline Mode',
        'You are offline. Your data has been saved locally and will be submitted automatically when online.',
        [{ text: 'OK', onPress: () => navigation.goBack() }]
      );
    }
  };

  if (isLoading) {
    return (
      <View style={[globalStyles.container, styles.centerContainer]}>
        <ActivityIndicator size="large" color="#4A90E2" />
        <Text style={styles.loadingText}>Loading your data...</Text>
      </View>
    );
  }

  if (!currentStepConfig) {
    return (
      <View style={[globalStyles.container, styles.centerContainer]}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={globalStyles.container}>
      {/* Offline Banner */}
      {!isOnline && (
        <View style={styles.offlineBanner}>
          <Text style={styles.offlineText}>
            📴 Offline Mode - Your data is saved locally
            {pendingCount > 0 && ` (${pendingCount} pending syncs)`}
          </Text>
        </View>
      )}
      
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
          componentName={currentStepConfig?.component}
          data={formData}
          onChange={updateFormData}
          contentData={currentStepConfig?.data}
        />
      </StepWrapper>
    </View>
  );
};

export default BusinessDetails;

const styles = StyleSheet.create({
  centerContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 14,
    color: '#666',
  },
  offlineBanner: {
    backgroundColor: '#FF9800',
    paddingVertical: 8,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  offlineText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
  },
});