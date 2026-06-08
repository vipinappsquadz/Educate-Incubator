// components/NavigationButtons.tsx
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
} from 'react-native';
import { hp, wp, moderateScale } from '../../../../shared/utils/responsive';
import { FONT_FAMILY } from '../../../../app/constants/typography';
import { Colors } from '../../../../app/constants/colors';

interface NavigationButtonsProps {
  currentIndex: number;
  totalSlides: number;
  onSkip: () => void;
  onNext: () => void;
}

export const NavigationButtons: React.FC<NavigationButtonsProps> = ({
  currentIndex,
  totalSlides,
  onSkip,
  onNext,
}) => {
  const isLastSlide = currentIndex === totalSlides - 1;

  return (
    <View style={styles.buttonContainer}>
      {/* Skip Button */}
      <Animated.View
        style={[
          styles.animatedButtonWrapper,
          {
            opacity: isLastSlide ? 0 : 1,
            width: isLastSlide ? 0 : '48%',
            marginRight: isLastSlide ? 0 : wp('3%'),
          },
        ]}
      >
        <TouchableOpacity
          style={[
            styles.skipButton,
            { backgroundColor: Colors.button.skip.background },
          ]}
          onPress={onSkip}
          activeOpacity={0.85}
        >
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* Next / Get Started */}
      <Animated.View
        style={[
          styles.animatedButtonWrapper,
          {
            width: isLastSlide ? '100%' : '48%',
            // height:hp(5)
          },
        ]}
      >
        <TouchableOpacity
          style={[
            styles.nextButton,
            { backgroundColor: Colors.button.next.background },
          ]}
          onPress={onNext}
          activeOpacity={0.85}
        >
          <Text style={styles.nextText}>
            {isLastSlide ? 'Get Started' : 'Next'}
          </Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: hp('6%'), // ← fixed height for the whole row
  },

  animatedButtonWrapper: {
    overflow: 'hidden',
    height: hp('6%'), // ← same height on both buttons always
    justifyContent: 'center',
  },

  skipButton: {
    height: hp('6%'), // ← explicit height instead of paddingVertical
    borderRadius: moderateScale(30),
    alignItems: 'center',
    justifyContent: 'center', // ← center text vertically
    borderWidth: 1,
    borderColor: Colors.button.skip.border,
    backgroundColor: Colors.button.skip.background,
  },

  nextButton: {
    height: hp('6%'), // ← same explicit height
    borderRadius: moderateScale(30),
    alignItems: 'center',
    justifyContent: 'center', // ← center text vertically
    backgroundColor: Colors.button.next.background,
  },

  skipText: {
    fontSize: wp('4%'),
    fontFamily: FONT_FAMILY.SEMI_BOLD,
    color: Colors.text.skip,
  },

  nextText: {
    fontSize: wp('4%'),
    fontFamily: FONT_FAMILY.SEMI_BOLD,
    color: Colors.text.next,
  },
});
