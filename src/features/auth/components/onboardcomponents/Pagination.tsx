// components/Pagination.tsx
import React from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { hp,wp,moderateScale } from '../../../../shared/utils/responsive';
import { Colors } from '../../../../app/constants/colors';
import { PaginationProps } from '../../types/onboarding.types';

export const Pagination: React.FC<PaginationProps> = ({
  currentIndex,
  totalSlides,
}) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.paginationContainer, { top: insets.top + hp('2%') }]}>
      <LinearGradient
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
          colors={Colors.gradient.blurOverlay as any}
        style={styles.paginationWrapper}
      >
        {Array.from({ length: totalSlides }).map((_, index) => {
          const isActive = index <= currentIndex;

          return (
            <Animated.View
              key={index}
              style={[
                styles.paginationDot,
                {
                  width: wp('29.5%'),
                  backgroundColor: isActive
                    ? Colors.pagination.active
                    : Colors.pagination.inactive,
                },
              ]}
            />
          );
        })}
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  paginationContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    zIndex: 100,
    alignItems: 'center',
  },
  paginationWrapper: {
    width: wp('94%'),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: moderateScale(12),
    overflow: 'hidden',
    paddingHorizontal: wp('0.8%'),
    height: hp(1.5),
  },
  paginationDot: {
    height: moderateScale(4),
    borderRadius: moderateScale(10),
    marginHorizontal: wp('0.5%'),
  },
});