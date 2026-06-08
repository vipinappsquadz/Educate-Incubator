import { StyleSheet, View } from 'react-native';
import React from 'react';
import { globalStyles } from '../../../shared/ui/styles/globalStyles';
import ArrowBack from '../../../shared/components/AppHeader/ArrowBack';
import AuthHeader from '../../../shared/components/AppHeader/AuthHeader';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../../app/navigation/types';
import AppInput from '../../../shared/ui/Input/AppInput';
import AppButton from '../../../shared/ui/Button/AppButton';
import { ROUTES } from '../../../app/navigation/routes';
import { hp } from '../../../shared/utils/responsive';

type NavigationProps = NativeStackScreenProps<
  AuthStackParamList,
  'DetailsScreen'
>;

const DetailsScreen = ({ navigation }: NavigationProps) => {
  return (
    <View style={globalStyles.screenContainer}>
      <View style={styles.content}>
        <ArrowBack
          onPress={() => {
            navigation.goBack();
          }}
        />

        <AuthHeader
          title="Complete Data"
          subtitle="Enter your personal data for your future profile"
        />

        <AppInput label="First name" placeholder="Ex : Diana" />

        <AppInput label="Last name" placeholder="Ex : Ze" />

        <AppInput
          label="Phone number"
          placeholder="Enter your number"
          isPhone
          countryCode="+91"
          flag={require('../../../assets/images/onboardImage/first.png')}
          keyboardType="phone-pad"
        />
      </View>

      {/* Fixed Bottom Button */}
      <View style={styles.bottomContainer}>
        <AppButton
          title="Continue"
          onPress={() => {
            navigation.navigate(ROUTES.SELECT_ROLE);
          }}
        />
      </View>
    </View>
  );
};

export default DetailsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },

  content: {
    flex: 1,
  },

  bottomContainer: {
    paddingBottom: hp(2),
  },
});
