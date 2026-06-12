// components/StepWrapper.tsx
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import ArrowBack from '../../../../shared/components/AppHeader/ArrowBack';
import { globalStyles } from '../../../../shared/ui/styles/globalStyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { hp, wp } from '../../../../shared/utils/responsive';
import { Colors } from '../../../../app/constants/colors';
import { FONT_FAMILY } from '../../../../app/constants/typography';
import AppButton from '../../../../shared/ui/Button/AppButton';
import AuthHeader from '../../../../shared/components/AppHeader/AuthHeader';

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
  stepTitle: string;
  stepSubtitle: string;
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
  stepTitle,
  stepSubtitle,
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
      <AuthHeader title={stepTitle} subtitle={stepSubtitle} />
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

// // components/BusinessDetailsCompo/StepWrapper.tsx
// import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
// import React from 'react';
// import ArrowBack from '../../../../shared/components/AppHeader/ArrowBack';
// import { globalStyles } from '../../../../shared/ui/styles/globalStyles';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import { hp, wp } from '../../../../shared/utils/responsive';
// import { Colors } from '../../../../app/constants/colors';
// import { FONT_FAMILY } from '../../../../app/constants/typography';
// import AppButton from '../../../../shared/ui/Button/AppButton';

// interface StepWrapperProps {
//   children: React.ReactNode;
//   stepNumber: number;
//   totalSteps: number;
//   onNext: () => void;
//   onBack: () => void;
//   onSkip: () => void;
//   isFirstStep: boolean;
//   isLastStep: boolean;
//   canSkip?: boolean;
//   navigation: any;
//   stepTitle?: string;
//   stepSubtitle?: string;
//   showProgress?: boolean;
//   showStepIndicator?: boolean;
// }

// const StepWrapper: React.FC<StepWrapperProps> = ({
//   children,
//   stepNumber,
//   totalSteps,
//   onNext,
//   onBack,
//   onSkip,
//   isFirstStep,
//   isLastStep,
//   canSkip = true,
//   navigation,
//   stepTitle,
//   stepSubtitle,
//   showProgress = true,
//   showStepIndicator = true,
// }) => {
//   const insets = useSafeAreaInsets();

//   return (
//     <View style={globalStyles.screenContainer}>
//       {/* Top Buttons Container - Back and Skip */}
//       <View style={[styles.topButtonsContainer, { paddingTop: insets.top }]}>
//         <ArrowBack
//           onPress={() => {
//             isFirstStep ? navigation.goBack() : onBack();
//           }}
//         />

//         {canSkip && !isLastStep && (
//           <TouchableOpacity style={styles.topSkipButton} onPress={onSkip}>
//             <Text style={styles.topSkipButtonText}>Skip</Text>
//           </TouchableOpacity>
//         )}
//       </View>

//       {/* Step Indicator (Optional) */}
//       {showStepIndicator && (
//         <View style={styles.stepIndicatorContainer}>
//           <Text style={styles.stepIndicatorText}>
//             Step {stepNumber} of {totalSteps}
//           </Text>
//         </View>
//       )}

//       {/* Progress Bar (Optional) */}
//       {showProgress && (
//         <View style={styles.progressContainer}>
//           <View style={styles.progressBar}>
//             <View
//               style={[
//                 styles.progressFill,
//                 { width: `${(stepNumber / totalSteps) * 100}%` },
//               ]}
//             />
//           </View>
//         </View>
//       )}

//       {/* Dynamic Title Section */}
//       {stepTitle && (
//         <View style={styles.titleContainer}>
//           <Text style={styles.title}>{stepTitle}</Text>
//           {stepSubtitle && <Text style={styles.subtitle}>{stepSubtitle}</Text>}
//         </View>
//       )}

//       {/* Content */}
//       <View style={styles.content}>{children}</View>

//       {/* Bottom Continue Button */}
//       <View style={styles.bottomButtonContainer}>
//         <AppButton
//           title={isLastStep ? "Submit" : "Continue"}
//           onPress={onNext}
//         />
//       </View>
//     </View>
//   );
// };

// export default StepWrapper;

// const styles = StyleSheet.create({
//   topButtonsContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingHorizontal: wp(4),
//   },
//   topSkipButton: {
//     backgroundColor: 'transparent',
//   },
//   topSkipButtonText: {
//     fontSize: wp(4),
//     color: Colors.title,
//     fontFamily: FONT_FAMILY.REGULAR,
//   },
//   stepIndicatorContainer: {
//     alignItems: 'center',
//     marginTop: hp(1),
//     marginBottom: hp(1),
//   },
//   stepIndicatorText: {
//     fontSize: wp(3.5),
//     fontFamily: FONT_FAMILY.MEDIUM,
//     color: Colors.placeholder || '#999',
//   },
//   progressContainer: {
//     paddingHorizontal: wp(4),
//     marginTop: hp(1),
//     marginBottom: hp(2),
//   },
//   progressBar: {
//     height: hp(0.5),
//     backgroundColor: Colors.border || '#E5E5E5',
//     borderRadius: hp(0.25),
//     overflow: 'hidden',
//   },
//   progressFill: {
//     height: '100%',
//     backgroundColor: Colors.btnBackground || '#4A90E2',
//     borderRadius: hp(0.25),
//   },
//   titleContainer: {
//     paddingHorizontal: wp(4),
//     marginBottom: hp(2),
//   },
//   title: {
//     fontSize: wp(5.5),
//     fontFamily: FONT_FAMILY.BOLD,
//     color: Colors.title || '#000',
//     marginBottom: hp(0.5),
//   },
//   subtitle: {
//     fontSize: wp(3.5),
//     fontFamily: FONT_FAMILY.REGULAR,
//     color: Colors.placeholder || '#999',
//   },
//   content: {
//     flex: 1,
//     paddingHorizontal: wp(4),
//   },
//   bottomButtonContainer: {
//     marginBottom: hp(2),
//     marginTop: hp(2),
//     paddingHorizontal: wp(4),
//   },
// });
