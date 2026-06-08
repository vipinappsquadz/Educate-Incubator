// screens/LoginScreen.tsx
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import React, { useState } from 'react';
import { hp, wp, moderateScale } from '../../../shared/utils/responsive';
import { FONT_FAMILY } from '../../../app/constants/typography';
import { Colors } from '../../../app/constants/colors';
import ArrowBack from '../../../shared/components/AppHeader/ArrowBack';
import { AppleLogo, GoogleLogo } from '../../../assets/icons';
import AppInput from '../../../shared/ui/Input/AppInput';
import AppButton from '../../../shared/ui/Button/AppButton';
import { ROUTES } from '../../../app/navigation/routes';
import AuthHeader from '../../../shared/components/AppHeader/AuthHeader';

const LoginScreen = ({ navigation }: any) => {
  const [email, setEmail] = useState('');

  const handleContinue = () => {
    // Handle continue logic
    console.log('Continue with email:', email);
    navigation.navigate(ROUTES.OTP_SCREEN);
  };

  const handleAppleLogin = () => {
    // Handle Apple login
    console.log('Apple login');
  };

  const handleGoogleLogin = () => {
    // Handle Google login
    console.log('Google login');
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Back Button */}
        <ArrowBack onPress={() => navigation.goBack()} />

        {/* Header Section */}
        <AuthHeader
          title="Get Started!"
          subtitle={`Create your account with your email or log in if 
you already have one.`}
        />

        {/* Email Input Section */}
        <AppInput
          label="Email"
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />

        <AppButton title="Continue" onPress={handleContinue} />

        {/* Already Have Account */}
        <TouchableOpacity
          onPress={() => navigation.navigate('SignIn')}
          activeOpacity={0.7}
        >
          <Text style={styles.alreadyHaveText}>I already have an account</Text>
        </TouchableOpacity>

        <Text style={styles.orText}>OR</Text>

        {/* Social Login Buttons */}
        <View style={styles.socialButtonsContainer}>
          {/* Google Login Button */}
          <TouchableOpacity
            style={styles.socialButton}
            onPress={handleGoogleLogin}
            activeOpacity={0.8}
          >
            <GoogleLogo height={20} width={20} />
            <Text style={styles.socialButtonText}>Continue with Google</Text>
          </TouchableOpacity>

          {/* Apple Login Button */}
          <TouchableOpacity
            style={styles.socialButton}
            onPress={handleAppleLogin}
            activeOpacity={0.8}
          >
            <AppleLogo height={20} width={20} />
            <Text style={styles.socialButtonText}>Continue with Apple</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.appBackground,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: wp('4%'),
  },
  alreadyHaveText: {
    textAlign: 'center',
    fontSize: wp('3.8%'),
    fontFamily: FONT_FAMILY?.MEDIUM || 'System',
    color: 'rgba(0,0,0,0.7)', // Dark grey text
    marginBottom: hp('4%'),
    //textDecorationLine: 'underline',
  },
  orText: {
    fontSize: wp('3.3 %'),
    color: Colors.subtitle2,
    fontFamily: FONT_FAMILY?.MEDIUM || 'System',
    textAlign: 'center',
  },
  // Social Buttons
  socialButtonsContainer: {
    gap: hp('2%'),
    marginTop: hp(2.5),
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.arrowBack,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: moderateScale(30),
    paddingVertical: hp('1.6%'),
    paddingHorizontal: wp('4%'),
  },
  socialButtonText: {
    fontSize: wp('3.8%'),
    fontFamily: FONT_FAMILY?.MEDIUM || 'System',
    color: Colors.title,
    letterSpacing: 0.2,
    marginLeft: 7,
  },
});

export default LoginScreen;
