import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from '../../../features/auth/screens/LoginScreen';
import SignupScreen from '../../../features/auth/screens/SignupScreen';
import OnboardingScreen from '../../../features/auth/screens/OnboardingScreen';
import OtpScreen from '../../../features/auth/screens/OtpScreen';

import { AuthStackParamList } from '../types';
import { ROUTES } from '../routes';
import DetailsScreen from '../../../features/auth/screens/DetailsScreen';
import SelectRoleScreen from '../../../features/auth/screens/SelectRoleScreen';
import LocationScreen from '../../../features/auth/screens/LocationScreen';
import AddPhotoScreen from '../../../features/auth/screens/AddPhotoScreen';
import AllowFaceId from '../../../features/auth/screens/AllowFaceId';
import BusinessDetails from '../../../features/auth/screens/BusinessDetails';

const Stack = createNativeStackNavigator<AuthStackParamList>();

const AuthNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
    >
      <Stack.Screen name={ROUTES.ONBOARDING} component={OnboardingScreen} />

      <Stack.Screen name={ROUTES.LOGIN} component={LoginScreen} />

      <Stack.Screen name={ROUTES.SIGNUP} component={SignupScreen} />

      <Stack.Screen name={ROUTES.OTP_SCREEN} component={OtpScreen} />
      <Stack.Screen name={ROUTES.DETAILS_SCREEN} component={DetailsScreen} />
      <Stack.Screen name={ROUTES.SELECT_ROLE} component={SelectRoleScreen} />
      <Stack.Screen name={ROUTES.LOCATION_SCREEN} component={LocationScreen} />
      <Stack.Screen name={ROUTES.ADD_PHOTO_SCREEN} component={AddPhotoScreen} />
      <Stack.Screen name={ROUTES.ALLOW_FACEID} component={AllowFaceId} />
      <Stack.Screen
        name={ROUTES.BUSINESS_DETAILS}
        component={BusinessDetails}
      />
    </Stack.Navigator>
  );
};

export default AuthNavigator;
