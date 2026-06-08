// components/ArrowBack.tsx
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { hp, wp } from '../../utils/responsive';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../../app/constants/colors';
import { ArrowLeft } from '../../../assets/icons';

interface ArrowBackProps {
  onPress?: () => void;
  color?: string;
  backgroundColor?: string;
  borderColor?: string;
  size?: number;
}

const ArrowBack = ({ onPress, size = wp(10) }: ArrowBackProps) => {
  return (
    <SafeAreaView style={{marginBottom: -hp(3) }}>
      <TouchableOpacity
        onPress={onPress}
        style={[
          styles.backButton,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: Colors.arrowBack,
            borderColor: Colors.border,
          },
        ]}
        activeOpacity={0.7}
      >
        <ArrowLeft height={20} width={20} />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default ArrowBack;

const styles = StyleSheet.create({
  backButton: {
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backArrow: {
    fontWeight: '400',
  },
});
