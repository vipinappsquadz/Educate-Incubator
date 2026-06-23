import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Screens
import MyNetworks from '../../../features/SharedScreens/MyNetworks/MyNetworks';

const Stack = createNativeStackNavigator();

const NetworkStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Network" component={MyNetworks} />

      {/* <Stack.Screen
        name="ConnectionRequests"
        component={ConnectionRequestsScreen}
      />

      <Stack.Screen
        name="UserProfile"
        component={UserProfileScreen}
      />

      <Stack.Screen
        name="Followers"
        component={FollowersScreen}
      /> */}
    </Stack.Navigator>
  );
};

export default NetworkStack;
