import { Alert, StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import ArrowBack from '../../../shared/components/AppHeader/ArrowBack';
import { hp, wp } from '../../../shared/utils/responsive';
import { globalStyles } from '../../../shared/ui/styles/globalStyles';
import AuthHeader from '../../../shared/components/AppHeader/AuthHeader';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../../app/navigation/types';
import { OtpInput } from '../components/OtpInput';
import { RouteProp } from '@react-navigation/native';

type Props = NativeStackScreenProps<AuthStackParamList, 'OtpScreen'>;

const OtpScreen = ({ navigation, route }: Props) => {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [timer, setTimer] = useState(60);
  const email = route?.params?.email ?? 'anaza@gmail.com';

  const handleOtpComplete = async () => {
    navigation.navigate('DetailsScreen');
  };

  const handleResendOtp = async () => {
    setIsLoading(true);
    try {
      // Replace with actual resend OTP API call
      console.log('Resending OTP to:', email);
      await new Promise<void>(resolve => setTimeout(resolve, 1000));
      setTimer(60);
      setError(false);
      Alert.alert('Success', 'OTP has been resent to your email');
    } catch (error) {
      Alert.alert('Error', 'Failed to resend OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={globalStyles.screenContainer}>
      <ArrowBack
        onPress={() => {
          navigation.goBack();
        }}
      />
      <AuthHeader
        title="Enter OTP Code"
        subtitle="Enter the OTP code we sent you anaza@gmail.com"
      />
      <View style={styles.otpContainer}>
        <OtpInput
          length={6}
          onOtpComplete={handleOtpComplete}
          onOtpChange={setOtp}
          autoFocus={true}
          error={error}
          timer={timer}
          onResend={handleResendOtp}
        />
      </View>
    </View>
  );
};

export default OtpScreen;

const styles = StyleSheet.create({
  otpContainer: {
    marginTop: hp('1%'),
    marginBottom: hp('3%'),
  },
});
