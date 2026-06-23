import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Screens
import Discover from '../../../features/SharedScreens/Discover/Discover'

const Stack = createNativeStackNavigator();

const DiscoverStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="Discover"
        component={Discover}
      />

      {/* <Stack.Screen
        name="Search"
        component={SearchScreen}
      />

      <Stack.Screen
        name="ProfileDetails"
        component={ProfileDetailsScreen}
      /> */}
    </Stack.Navigator>
  );
};

export default DiscoverStack;