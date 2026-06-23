import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProfileScreen from '../../../features/SharedScreens/Profile/ProfileScreen';

const Stack = createNativeStackNavigator();

const AccountStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="Account"
        component={ProfileScreen}
      />

      {/* <Stack.Screen
        name="EditProfile"
        component={EditProfileScreen}
      />

      <Stack.Screen
        name="Settings"
        component={SettingsScreen}
      /> */}
    </Stack.Navigator>
  );
};

export default AccountStack;