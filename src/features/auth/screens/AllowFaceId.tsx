import { Image, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { globalStyles } from '../../../shared/ui/styles/globalStyles';
import { FaceId } from '../../../assets/icons';
import ArrowBack from '../../../shared/components/AppHeader/ArrowBack';
import { hp, wp } from '../../../shared/utils/responsive';
import { Colors } from '../../../app/constants/colors';
import { FONT_FAMILY } from '../../../app/constants/typography';
import AppButton from '../../../shared/ui/Button/AppButton';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../../app/navigation/types';
import { AppImages } from '../../../assets/images';
import ReactNativeBiometrics from 'react-native-biometrics';
import biometricService from '../../../services/biometrics/biometricService';

type NavigationProps = NativeStackScreenProps<
  AuthStackParamList,
  'AllowFaceId'
>;

const rnBiometrics = new ReactNativeBiometrics();

const AllowFaceId = ({ navigation }: NavigationProps) => {
  const [showWelcome, setShowWelcome] = useState(true);

  const handleAllow = async () => {
   navigation.navigate('BusinessDetails',{})
    const isAuthenticated = await biometricService.authenticate(
      'Unlock with Face ID',
    );

    if (isAuthenticated) {
      console.log('Success');

      // navigation.navigate('Home');
    } else {
      console.log('Authentication failed');
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowWelcome(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (showWelcome) {
    return (
      <View style={[globalStyles.screenContainer, globalStyles.center]}>
        <Image source={AppImages.User} style={styles.img} />

        <Text style={styles.welcomeText}>Welcome Friend!</Text>

        <Text style={styles.welcomeDesc}>
          You are all setup. Let's show your{'\n'}
          business to the world.
        </Text>
      </View>
    );
  }

  return (
    <View style={globalStyles.screenContainer}>
      <View style={[globalStyles.center, { marginBottom: -hp(10) }]}>
        <FaceId height={150} width={150} />

        <Text style={styles.txt}>Allow Face ID</Text>
        <Text style={styles.desc}>
          Enable Face ID for faster access to stake
        </Text>
      </View>
      <View style={styles.bottomview}>
        <View style={styles.btnview}>
          <AppButton
            title="Allow"
            onPress={() => {
              handleAllow();
            }}
            textStyle={styles.btntxt}
            border
          />
          <AppButton
            title="Not Now"
            onPress={() => {}}
            backgroundColor={'#fff'}
            textColor={Colors.title}
            border
            bordercolor={Colors.btnBackground}
            textStyle={styles.btntxt}
            style={{ marginTop: -hp(1) }}
          />
        </View>
      </View>
    </View>
  );
};

export default AllowFaceId;

const styles = StyleSheet.create({
  bottomview: {
    height: hp(17),
    width: wp(100),
    marginLeft: -wp(4),
    borderTopWidth: 1,
    borderColor: Colors.border,
  },
  txt: {
    fontSize: wp(6),
    fontFamily: FONT_FAMILY.BOLD,
    marginTop: -hp(2),
  },
  desc: {
    fontSize: wp(4),
    fontFamily: FONT_FAMILY.REGULAR,
    color: Colors.subtitle,
    marginTop: hp(0.5),
  },
  btnview: { paddingHorizontal: wp(8), marginTop: hp(1) },
  btntxt: {
    fontSize: wp(4),
    fontFamily: FONT_FAMILY.REGULAR,
  },
  welcomeText: {
    fontSize: wp(6),
    fontFamily: FONT_FAMILY.SEMI_BOLD,
    marginTop: hp(2),
    textAlign: 'center',
  },

  welcomeDesc: {
    fontSize: wp(3.5),
    color: Colors.subtitle,
    marginTop: hp(0.5),
    fontFamily: FONT_FAMILY.REGULAR,
    textAlign: 'center',
    lineHeight: hp(2.5),
    paddingHorizontal: wp(10),
  },
  img: {
    height: wp(35),
    width: wp(35),
    borderRadius: wp(20),
  },
});
