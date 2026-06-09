// BusinessDetails.tsx
import { StyleSheet, View, Alert } from 'react-native';
import React, { useState } from 'react';
import StepWrapper from '../components/BusinessDetailsCompo/StepWrapper';

// Import all 10 steps
import Step1_YourIdea from '../components/BusinessDetailsCompo/Step1_YourIdea';
import Step2_DescribeIdea from '../components/BusinessDetailsCompo/Step2_DescribeIdea';
import Step3_HowIdeaHelp from '../components/BusinessDetailsCompo/Step3_HowIdeaHelp';
import Step4_WhatAchieve from '../components/BusinessDetailsCompo/Step4_WhatAchieve';
import Step5_ShowWork from '../components/BusinessDetailsCompo/Step5_ShowWork';
import Step6_OperateFrom from '../components/BusinessDetailsCompo/Step6_OperateFrom';
import Step7_EmploymentPotential from '../components/BusinessDetailsCompo/Step7_EmploymentPotential';
import Step8_AnyExp from '../components/BusinessDetailsCompo/Step8_AnyExp';
import Step9_Support from '../components/BusinessDetailsCompo/Step9_Support';
import Step10_ReviewInfo from '../components/BusinessDetailsCompo/Step10_ReviewInfo';
import { BusinessFormData } from '../types/business.types';
import {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../../app/navigation/types';
import { SafeAreaView } from 'react-native-safe-area-context';

type NavigationProps = NativeStackScreenProps<
  AuthStackParamList,
  'BusinessDetails'
>;

const BusinessDetails = ({ navigation }: NavigationProps) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [formData, setFormData] = useState<BusinessFormData>({
    // Step 1
    yourIdea: '',
    // Step 2
    ideaDescription: '',
    keyFeatures: '',
    // Step 3
    howItHelps: '',
    targetAudience: '',
    // Step 4
    shortTermGoals: '',
    longTermGoals: '',
    successMetrics: '',
    // Step 5
    projectStage: '',
    portfolioLink: '',
    // Step 6
    operateFrom: '',
    customLocation: '',
    city: '',
    // Step 7
    initialTeam: '',
    futureJobs: '',
    requiredSkills: '',
    // Step 8
    hasExperience: null,
    experienceDetails: '',
    yearsOfExp: '',
    teamExperience: '',
    // Step 9
    supportNeeded: [],
    supportDetails: '',
    investmentRequired: '',
  });

  const totalSteps = 10;

  const updateFormData = (newData: Partial<BusinessFormData>): void => {
    setFormData(prev => ({ ...prev, ...newData }));
  };

  const handleNext = (): void => {
    if (!validateCurrentStep()) {
      Alert.alert(
        'Missing Information',
        'Please fill in all required fields before continuing.',
      );
      return;
    }

    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
    } else {
      handleSubmit();
    }
  };

  const handleBack = (): void => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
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
            if (currentStep < totalSteps) {
              setCurrentStep(prev => prev + 1);
            }
          },
        },
      ],
    );
  };

  const validateCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return formData.yourIdea && formData.yourIdea.trim().length > 0;
      case 2:
        return (
          formData.ideaDescription && formData.ideaDescription.trim().length > 0
        );
      case 3:
        return formData.howItHelps && formData.howItHelps.trim().length > 0;
      case 4:
        return (
          formData.shortTermGoals && formData.shortTermGoals.trim().length > 0
        );
      case 5:
        return formData.projectStage && formData.projectStage.trim().length > 0;
      case 6:
        return formData.operateFrom && formData.operateFrom.trim().length > 0;
      case 7:
        return !!formData.initialTeam && !!formData.futureJobs;
      case 8:
        return true; // Optional step
      case 9:
        return true; // Optional step
      case 10:
        return true; // Review step - no validation needed
      default:
        return true;
    }
  };

  const handleSubmit = async (): Promise<void> => {
    console.log('Final Form Data:', formData);

    // Here you would typically send data to your backend
    // try {
    //   const response = await api.submitBusinessDetails(formData)
    //   if (response.success) {
    //     Alert.alert('Success', 'Your application has been submitted!')
    //   }
    // } catch (error) {
    //   Alert.alert('Error', 'Failed to submit. Please try again.')
    // }

    Alert.alert(
      'Success',
      'Your business details have been submitted successfully! We will review and contact you soon.',
      [{ text: 'OK', onPress: () => console.log('Submitted') }],
    );
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1_YourIdea data={formData} onChange={updateFormData} />;
      case 2:
        return <Step2_DescribeIdea data={formData} onChange={updateFormData} />;
      case 3:
        return <Step3_HowIdeaHelp data={formData} onChange={updateFormData} />;
      case 4:
        return <Step4_WhatAchieve data={formData} onChange={updateFormData} />;
      case 5:
        return <Step5_ShowWork data={formData} onChange={updateFormData} />;
      case 6:
        return <Step6_OperateFrom data={formData} onChange={updateFormData} />;
      case 7:
        return (
          <Step7_EmploymentPotential
            data={formData}
            onChange={updateFormData}
          />
        );
      case 8:
        return <Step8_AnyExp data={formData} onChange={updateFormData} />;
      case 9:
        return <Step9_Support data={formData} onChange={updateFormData} />;
      case 10:
        return <Step10_ReviewInfo data={formData} onChange={updateFormData} />;
      default:
        return <Step1_YourIdea data={formData} onChange={updateFormData} />;
    }
  };

  return (
    <View style={styles.container}>
      <StepWrapper
        stepNumber={currentStep}
        totalSteps={totalSteps}
        navigation={navigation}
        onNext={handleNext}
        onBack={handleBack}
        onSkip={handleSkip}
        isFirstStep={currentStep === 1}
        isLastStep={currentStep === totalSteps}
        canSkip={
          currentStep !== 1 && currentStep !== totalSteps && currentStep !== 10
        }
      >
        {renderStep()}
      </StepWrapper>
    </View>
  );
};

export default BusinessDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
