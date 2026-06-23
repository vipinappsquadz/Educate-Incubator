import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ChatList from '../../../features/SharedScreens/Chats/ChatList';

// Screens


const Stack = createNativeStackNavigator();

const ChatStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="ChatList"
        component={ChatList}
      />

      {/* <Stack.Screen
        name="Chat"
        component={ChatScreen}
      />

      <Stack.Screen
        name="UserProfile"
        component={UserProfileScreen}
      /> */}
    </Stack.Navigator>
  );
};

export default ChatStack;