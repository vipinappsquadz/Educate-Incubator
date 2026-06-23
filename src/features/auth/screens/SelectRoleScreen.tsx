// import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// import React from 'react';

// import { globalStyles } from '../../../shared/ui/styles/globalStyles';
// import ArrowBack from '../../../shared/components/AppHeader/ArrowBack';
// import { NativeStackScreenProps } from '@react-navigation/native-stack';
// import { AuthStackParamList } from '../../../app/navigation/types';
// import AuthHeader from '../../../shared/components/AppHeader/AuthHeader';

// import { hp, wp, moderateScale } from '../../../shared/utils/responsive';
// import { Colors } from '../../../app/constants/colors';
// import { FONT_FAMILY } from '../../../app/constants/typography';

// import {
//   Advisor,
//   BusinessOwner,
//   Entrepreneur,
//   Investor,
//   Partner,
// } from '../../../assets/icons';
// import AppButton from '../../../shared/ui/Button/AppButton';

// type NavigationProps = NativeStackScreenProps<
//   AuthStackParamList,
//   'SelectRoleScreen'
// >;

// const roles = [
//   {
//     id: 1,
//     title: 'New Entrepreneur',
//     subtitle: 'Ready To Start, Looking For Support',
//     icon: <Entrepreneur width={40} height={40} />,
//   },
//   {
//     id: 2,
//     title: 'Small Business Owner',
//     subtitle: 'Already Running, Ready To Grow',
//     icon: <BusinessOwner width={40} height={40} />,
//   },
//   {
//     id: 3,
//     title: 'Mentor & Advisor',
//     subtitle: 'Experienced And Ready To Guide',
//     icon: <Advisor width={40} height={40} />,
//   },
//   {
//     id: 4,
//     title: 'Investor',
//     subtitle: 'Looking To Fund And Grow Businesses',
//     icon: <Investor width={40} height={40} />,
//   },
//   {
//     id: 5,
//     title: 'Sourcing Partner',
//     subtitle: 'Connecting Businesses With The Right Suppliers',
//     icon: <Partner width={40} height={40} />,
//     fullWidth: true,
//   },
// ];

// const SelectRoleScreen = ({ navigation }: NavigationProps) => {
//   return (
//     <View style={globalStyles.screenContainer}>
//       <ArrowBack onPress={() => navigation.goBack()} />

//       <AuthHeader
//         title="What Are You?"
//         subtitle={'Pick that best fits you.You can change this \nlater.'}
//       />

//       <View style={styles.gridContainer}>
//         {roles.map(item => (
//           <TouchableOpacity
//             key={item.id}
//             activeOpacity={0.8}
//             style={[styles.card, item.fullWidth && styles.fullWidthCard]}
//           >
//             <View style={styles.iconContainer}>{item.icon}</View>

//             <Text style={styles.title}>{item.title}</Text>

//             <Text style={styles.subtitle}>{item.subtitle}</Text>
//           </TouchableOpacity>
//         ))}
//       </View>
//       <View style={{ paddingBottom: hp(2) }}>
//         <AppButton
//           title="Continue"
//           onPress={() => {
//             navigation.navigate('LocationScreen');
//           }}
//         />
//       </View>
//     </View>
//   );
// };

// export default SelectRoleScreen;

// const styles = StyleSheet.create({
//   gridContainer: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-between',
//     flex: 1,
//     // marginTop: -hp(2),
//   },

//   card: {
//     width: '48%',
//     borderWidth: 1,
//     borderColor: Colors.border,
//     borderRadius: moderateScale(12),
//     paddingVertical: hp(2),
//     paddingHorizontal: wp(4),
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: hp(2),
//     backgroundColor: '#FFFFFF',
//     minHeight: hp(15),
//   },

//   fullWidthCard: {
//     width: '100%',
//     minHeight: hp(16),
//   },

//   iconContainer: {
//     borderRadius: wp(7),
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: hp(1.8),
//   },

//   title: {
//     fontSize: wp(3.5),
//     fontFamily: FONT_FAMILY.SEMI_BOLD,
//     color: Colors.title,
//     marginBottom: hp(0.8),
//     textAlign: 'center',
//   },

//   subtitle: {
//     fontSize: wp(3),
//     fontFamily: FONT_FAMILY.MEDIUM,
//     color: Colors.placeholder2,
//     textAlign: 'center',
//     lineHeight: hp(2.2),
//   },
// });

// screens/SelectRoleScreen.tsx (Updated with Redux)

import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import { useAppDispatch } from '../../../app/hooks/useAppDispatch';
import { setRole } from '../redux/slices/role/roleSlice';
import {
  initializeStepsByRole,
  resetSteps,
  setSteps,
} from '../redux/slices/steps/stepsSlice';
import { resetBusinessData } from '../redux/slices/business/businessSlice';
import { globalStyles } from '../../../shared/ui/styles/globalStyles';
import ArrowBack from '../../../shared/components/AppHeader/ArrowBack';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../../app/navigation/types';
import AuthHeader from '../../../shared/components/AppHeader/AuthHeader';
import { hp, wp, moderateScale } from '../../../shared/utils/responsive';
import { Colors } from '../../../app/constants/colors';
import { FONT_FAMILY } from '../../../app/constants/typography';
import {
  Advisor,
  BusinessOwner,
  Entrepreneur,
  Investor,
  Partner,
} from '../../../assets/icons';
import AppButton from '../../../shared/ui/Button/AppButton';
import { ROLE_STEPS_CONFIG } from '../../../app/constants/roleStepConfig';

type NavigationProps = NativeStackScreenProps<
  AuthStackParamList,
  'SelectRoleScreen'
>;

const roles = [
  {
    id: 1,
    title: 'New Entrepreneur',
    subtitle: 'Ready To Start, Looking For Support',
    icon: <Entrepreneur width={40} height={40} />,
    roleKey: 'New Entrepreneur' as const,
  },
  {
    id: 2,
    title: 'Small Business Owner',
    subtitle: 'Already Running, Ready To Grow',
    icon: <BusinessOwner width={40} height={40} />,
    roleKey: 'Small Business Owner' as const,
  },
  {
    id: 3,
    title: 'Mentor & Advisor',
    subtitle: 'Experienced And Ready To Guide',
    icon: <Advisor width={40} height={40} />,
    roleKey: 'Mentor & Advisor' as const,
  },
  {
    id: 4,
    title: 'Investor',
    subtitle: 'Looking To Fund And Grow Businesses',
    icon: <Investor width={40} height={40} />,
    roleKey: 'Investor' as const,
  },
  {
    id: 5,
    title: 'Sourcing Partner',
    subtitle: 'Connecting Businesses With The Right Suppliers',
    icon: <Partner width={40} height={40} />,
    roleKey: 'Sourcing Partner' as const,
    fullWidth: true,
  },
];

const SelectRoleScreen = ({ navigation }: NavigationProps) => {
  const dispatch = useAppDispatch();
  const [selectedRole, setSelectedRole] = useState<string | null>(null);

  const handleRoleSelect = (roleKey: string) => {
    setSelectedRole(roleKey);
  };

  // const handleContinue = () => {
  //   if (selectedRole) {
  //     // Reset any existing business data
  //     dispatch(resetBusinessData());

  //     // Set the role in Redux
  //     dispatch(setRole(selectedRole as any));

  //     // Get the steps for this role (full step objects)
  //     const roleSteps = ROLE_STEPS_CONFIG[selectedRole as keyof typeof ROLE_STEPS_CONFIG]?.steps || [];

  //     // Store the full step objects in Redux
  //     dispatch(setSteps(roleSteps));

  //     // Navigate to BusinessDetails
  //     navigation.navigate('BusinessDetails');
  //   }
  // };

  // screens/SelectRoleScreen.tsx (Updated navigation)
  const handleContinue = () => {
    if (selectedRole) {
      dispatch(resetBusinessData());
      dispatch(setRole(selectedRole as any));
      dispatch(initializeStepsByRole(selectedRole));
      //navigation.navigate('BusinessDetails', { userRole: selectedRole });
      navigation.navigate('LocationScreen');
    }
  };

  return (
    <View style={globalStyles.screenContainer}>
      <ArrowBack onPress={() => navigation.goBack()} />

      <AuthHeader
        title="What Are You?"
        subtitle={'Pick that best fits you.You can change this \nlater.'}
      />

      <View style={styles.gridContainer}>
        {roles.map(item => (
          <TouchableOpacity
            key={item.id}
            activeOpacity={0.8}
            style={[
              styles.card,
              item.fullWidth && styles.fullWidthCard,
              selectedRole === item.roleKey && styles.selectedCard,
            ]}
            onPress={() => handleRoleSelect(item.roleKey)}
          >
            <View style={styles.iconContainer}>{item.icon}</View>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.subtitle}>{item.subtitle}</Text>
            {selectedRole === item.roleKey && (
              <View style={styles.selectedBadge}>
                <Text style={styles.selectedBadgeText}>✓</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>

      <View style={{ paddingBottom: hp(2) }}>
        <AppButton
          title="Continue"
          onPress={handleContinue}
          disabled={!selectedRole}
        />
      </View>
    </View>
  );
};

export default SelectRoleScreen;

const styles = StyleSheet.create({
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    flex: 1,
  },
  card: {
    width: '48%',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: moderateScale(12),
    paddingVertical: hp(2),
    paddingHorizontal: wp(4),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: hp(2),
    backgroundColor: '#FFFFFF',
    minHeight: hp(15),
    position: 'relative',
  },
  selectedCard: {
    borderColor: Colors.btnBackground || '#4A90E2',
    borderWidth: 2,
    backgroundColor: Colors.lightgrey || '#f9f9f9',
  },
  fullWidthCard: {
    width: '100%',
    minHeight: hp(16),
  },
  iconContainer: {
    borderRadius: wp(7),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: hp(1.8),
  },
  title: {
    fontSize: wp(3.5),
    fontFamily: FONT_FAMILY.SEMI_BOLD,
    color: Colors.title,
    marginBottom: hp(0.8),
    textAlign: 'center',
  },
  subtitle: {
    fontSize: wp(3),
    fontFamily: FONT_FAMILY.MEDIUM,
    color: Colors.placeholder2,
    textAlign: 'center',
    lineHeight: hp(2.2),
  },
  selectedBadge: {
    position: 'absolute',
    top: hp(1),
    right: wp(2),
    width: wp(5),
    height: wp(5),
    borderRadius: wp(2.5),
    backgroundColor: Colors.btnBackground || '#4A90E2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedBadgeText: {
    color: '#fff',
    fontSize: wp(3),
    fontWeight: 'bold',
  },
});
