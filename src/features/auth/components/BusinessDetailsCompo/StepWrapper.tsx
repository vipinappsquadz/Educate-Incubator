// components/StepWrapper.tsx
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import ArrowBack from '../../../../shared/components/AppHeader/ArrowBack';
import { globalStyles } from '../../../../shared/ui/styles/globalStyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { wp } from '../../../../shared/utils/responsive';
import { Colors } from '../../../../app/constants/colors';
import { FONT_FAMILY } from '../../../../app/constants/typography';
import AppButton from '../../../../shared/ui/Button/AppButton';

interface StepWrapperProps {
  children: React.ReactNode;
  stepNumber: number;
  totalSteps: number;
  onNext: () => void;
  onBack: () => void;
  onSkip: () => void;
  isFirstStep: boolean;
  isLastStep: boolean;
  canSkip?: boolean;
  navigation: any;
}

const StepWrapper: React.FC<StepWrapperProps> = ({
  children,
  stepNumber,
  totalSteps,
  onNext,
  onBack,
  onSkip,
  isFirstStep,
  isLastStep,
  canSkip = true,
  navigation,
}) => {
  const insets = useSafeAreaInsets();
  return (
    <View style={globalStyles.screenContainer}>
      <View style={styles.topButtonsContainer}>
        <ArrowBack
          onPress={() => {
            isFirstStep ? navigation.goBack() : onBack();
          }}
        />

        <TouchableOpacity
          style={[styles.topSkipButton, { paddingTop: insets.top }]}
          onPress={onSkip}
        >
          <Text style={styles.topSkipButtonText}>Skip</Text>
        </TouchableOpacity>
      </View>

      
      <View style={styles.content}>{children}</View>

      
      <View style={styles.bottomButtonContainer}>
        <AppButton
          title="Continue"
          onPress={() => {
            onNext();
          }}
        />
      </View>
    </View>
  );
};

export default StepWrapper;

const styles = StyleSheet.create({
  topButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
    alignItems: 'center',
  },

  topSkipButton: {
    backgroundColor: 'transparent',
  },
  topSkipButtonText: {
    fontSize: wp(4),
    color: Colors.title,
    fontFamily: FONT_FAMILY.REGULAR,
  },
  content: {
    flex: 1,
  },
  bottomButtonContainer: {
    marginBottom: 20,
    marginTop: 20,
  },
});
