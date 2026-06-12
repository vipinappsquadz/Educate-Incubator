// hooks/useCurrentStep.ts
import { useAppSelector } from '../../../app/hooks/useAppDispatch';
import { RootState } from '../../../app/redux/store/store';

export const useCurrentStep = () => {
  const stepList = useAppSelector((state: RootState) => state.steps.stepList);
  const currentStep = useAppSelector(
    (state: RootState) => state.steps.currentStep,
  );

  const currentStepData = stepList[currentStep - 1];
  const isLastStep = currentStep === stepList.length;
  const isFirstStep = currentStep === 1;
  const progress = (currentStep / stepList.length) * 100;

  return {
    currentStepData,
    currentStepNumber: currentStep,
    totalSteps: stepList.length,
    isLastStep,
    isFirstStep,
    progress,
    stepTitle: currentStepData?.title,
    stepSubtitle: currentStepData?.subtitle,
    isRequired: currentStepData?.isRequired,
  };
};
