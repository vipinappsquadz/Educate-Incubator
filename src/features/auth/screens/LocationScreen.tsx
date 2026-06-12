import { Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { globalStyles } from '../../../shared/ui/styles/globalStyles';
import ArrowBack from '../../../shared/components/AppHeader/ArrowBack';
import AuthHeader from '../../../shared/components/AppHeader/AuthHeader';
import { hp, wp } from '../../../shared/utils/responsive';
import { AppImages } from '../../../assets/images/index';
import AppButton from '../../../shared/ui/Button/AppButton';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../../app/navigation/types';

type Props = NativeStackScreenProps<AuthStackParamList, 'LocationScreen'>;

const LocationScreen = ({ navigation }: Props) => {
  return (
    <View style={globalStyles.screenContainer}>
      <ArrowBack onPress={() => navigation.goBack()} />
      <AuthHeader
        title="Where Are You Located?"
        subtitle="This helps people near you find your business."
      />

      <View style={styles.contentContainer}>
        <Image source={AppImages.Location} style={styles.img} />
      </View>

      <View style={globalStyles.buttonContainer}>
        <AppButton title="Continue" onPress={() => {navigation.navigate('AddPhotoScreen')}} />
      </View>
    </View>
  );
};

export default LocationScreen;

const styles = StyleSheet.create({
  contentContainer: {
    flex: 1,
    // justifyContent: 'center',
    alignItems: 'center',
  },
  img: {
    height: hp(40),
    width: wp(92),
  },
 
});
