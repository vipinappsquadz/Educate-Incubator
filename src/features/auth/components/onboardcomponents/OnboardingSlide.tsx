// components/OnboardingSlide.tsx
import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { hp, wp, moderateScale } from '../../../../shared/utils/responsive';
import { FONT_FAMILY } from '../../../../app/constants/typography';
import { Colors } from '../../../../app/constants/colors';
import { OnboardingSlideProps } from '../../types/onboarding.types';
import { BlurredImageBackground } from './BlurredImageBackground';

const { width, height } = Dimensions.get('window');

export const OnboardingSlide: React.FC<OnboardingSlideProps> = ({
  item,
  index,
}) => {
  const IconComponent = item.icon;

  return (
    <View style={styles.slideContainer}>
      <BlurredImageBackground image={item.image} index={index} />

      <View style={styles.bottomContainer}>
        <View style={styles.blurContainer}>
          <LinearGradient
            colors={Colors.gradient.blurOverlay as any}
            style={StyleSheet.absoluteFill}
          />

          <View style={styles.innerContent}>
            <View style={styles.circle}>
              {IconComponent && <IconComponent width={20} height={20} />}
            </View>

            <View style={styles.glassTint} />

            <View style={styles.contentContainer}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.description}>{item.description}</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  slideContainer: {
    width: width,
    height: height,
  },
  bottomContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  blurContainer: {
    height: hp('44%'),
    width: '100%',
    overflow: 'hidden',
    justifyContent: 'flex-end',
    paddingHorizontal: wp('4%'),
    paddingBottom: hp('12%'),
    borderTopLeftRadius: moderateScale(30),
    borderTopRightRadius: moderateScale(30),
    position: 'relative',
  },
  glassTint: {
    ...StyleSheet.absoluteFill,
  },
  contentContainer: {
    zIndex: 1,
  },
  circle: {
    height: wp(10),
    width: wp(10),
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: wp(5),
  },
  title: {
    fontSize: wp('7%'),
    color: Colors.text.primary,
    fontFamily: FONT_FAMILY.EXTRA_BOLD,
    textTransform: 'uppercase',
    lineHeight: hp(4.5),
  },
  description: {
    fontSize: wp('3.8%'),
    color: Colors.text.secondary,
    lineHeight: hp('2.5%'),
    fontFamily: FONT_FAMILY.REGULAR,
    marginBottom: hp(1),
    marginTop: hp(1.2),
  },
  innerContent: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-start',
    gap: hp('2%'),
  },
});
