// hooks/useStepValidation.ts
import { useAppSelector } from '../../../app/hooks/useAppDispatch';
import { RootState } from '../../../app/redux/store/store';

export const useStepValidation = () => {
  const formData = useAppSelector((state: RootState) => state.business);
  const stepList = useAppSelector((state: RootState) => state.steps.stepList);
  const currentStep = useAppSelector(
    (state: RootState) => state.steps.currentStep,
  );

  const validateCurrentStep = (): boolean => {
    const currentStepName = stepList[currentStep - 1];

    switch (currentStepName) {
      case 'Step1_YourIdea':
        return (formData.selectedBusinessTypeIds?.length || 0) > 0;
      case 'Step2_DescribeIdea':
        return (formData.businessDescription?.trim().length || 0) > 0;
      case 'Step3_HowIdeaHelp':
        return (
          formData.ImageorVideo !== null &&
          formData.ImageorVideo?.uri !== undefined
        );
      case 'Step4_WhatAchieve':
        return (formData.teamSize?.trim().length || 0) > 0;
      case 'Step5_ShowWork':
        return (formData.projectStage?.trim().length || 0) > 0;
      case 'Step6_OperateFrom':
        return (
          (formData.businessGrowthNeeds?.length || 0) > 0 ||
          (formData.customGrowthNeed?.trim().length || 0) > 0
        );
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

  return { validateCurrentStep };
};
