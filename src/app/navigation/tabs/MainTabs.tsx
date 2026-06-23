import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet } from 'react-native';
import HomeStack from '../stacks/HomeStack';
import NetworkStack from '../stacks/NetworkStack';
import DiscoverStack from '../stacks/DiscoverStack';
import ChatStack from '../stacks/ChatStack';
import AccountStack from '../stacks/AccountStack';
import { TAB_ICONS } from './tabConfig';
import { Colors } from '../../constants/colors';
import { hp, wp } from '../../../shared/utils/responsive';
import { FONT_FAMILY } from '../../../app/constants/typography';

const Tab = createBottomTabNavigator();

const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: Colors.tabtitle,
        tabBarInactiveTintColor: Colors.tabinactive,

        tabBarStyle: styles.tabBarStyle,

        tabBarLabelStyle: styles.tabBarLabelStyle,

        tabBarIconStyle: styles.tabBarIconStyle,

        tabBarIcon: ({ focused }) => {
          const Icon = focused
            ? TAB_ICONS[route.name as keyof typeof TAB_ICONS].active
            : TAB_ICONS[route.name as keyof typeof TAB_ICONS].inactive;

          return <Icon width={24} height={24} />;
        },
      })}
    >
      <Tab.Screen
        name="HomeStack"
        component={HomeStack}
        options={{
          title: 'Home',
        }}
      />

      <Tab.Screen
        name="NetworkStack"
        component={NetworkStack}
        options={{
          title: 'My Network',
        }}
      />

      <Tab.Screen
        name="DiscoverStack"
        component={DiscoverStack}
        options={{
          title: 'Discover',
        }}
      />

      <Tab.Screen
        name="ChatStack"
        component={ChatStack}
        options={{
          title: 'Chats',
        }}
      />

      <Tab.Screen
        name="AccountStack"
        component={AccountStack}
        options={{
          title: 'Account',
        }}
      />
    </Tab.Navigator>
  );
};

export default MainTabs;

const styles = StyleSheet.create({
  tabBarStyle: {
    height: hp(10),
    paddingBottom: hp(1),
    borderTopWidth: 1,
    borderTopColor: Colors.tabborder,
  },

  tabBarIconStyle: {
    marginTop: hp(0.5),
  },

  tabBarLabelStyle: {
    fontSize: wp(3),
    marginBottom: hp(0.5),
    fontFamily: FONT_FAMILY.REGULAR,
  },
});
