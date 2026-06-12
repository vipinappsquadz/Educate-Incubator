import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import { globalStyles } from '../../../shared/ui/styles/globalStyles';
import ArrowBack from '../../../shared/components/AppHeader/ArrowBack';
import AuthHeader from '../../../shared/components/AppHeader/AuthHeader';
import { hp, wp } from '../../../shared/utils/responsive';
import AppButton from '../../../shared/ui/Button/AppButton';
import { AppImages } from '../../../assets/images/index';
import { Colors } from '../../../app/constants/colors';
import { FONT_FAMILY } from '../../../app/constants/typography';
import { useMediaPicker } from '../../../shared/hooks/useMediaPicker';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../../app/navigation/types';
import { ROUTES } from '../../../app/navigation/routes';

type NavigationProps = NativeStackScreenProps<
  AuthStackParamList,
  'AddPhotoScreen'
>;

const AddPhotoScreen = ({ navigation }: NavigationProps) => {
  const { media, selectImages } = useMediaPicker();

  return (
    <View style={globalStyles.screenContainer}>
      <ArrowBack onPress={() => navigation.goBack()} />
      <AuthHeader
        title="Add Your Photo"
        subtitle={`Create your account with your email or log in if
already have.`}
      />
      <View style={styles.wrapper}>
        <View style={styles.picContainer}>
          {media ? (
            <Image source={{ uri: media?.[0]?.path }} style={styles.pic} />
          ) : (
            <Image source={AppImages.Location} style={styles.pic} />
          )}
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => {
              selectImages();
            }}
          >
            <View style={styles.addButtonRow}>
              <Text style={styles.addButtonIcon}>📷</Text>
              <Text style={styles.addButtonText}>Add Photo</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
      <View style={globalStyles.btndivider} />
      <View style={globalStyles.buttonContainer}>
        <AppButton
          title="Continue"
          onPress={() => {
            navigation.navigate(ROUTES.ALLOW_FACEID);
          }}
        />
      </View>
    </View>
  );
};

export default AddPhotoScreen;

const styles = StyleSheet.create({
  wrapper: {
    height: hp(60),
    width: wp(92),
    justifyContent: 'center',
    alignItems: 'center',
  },
  mainwrapper: {
    height: hp(89),
    width: wp(92),
    marginBottom: hp(1),
    backgroundColor: 'red',
  },
  picContainer: {
    position: 'relative',
    height: wp(56),
    width: wp(56),
  },
  pic: {
    height: wp(56),
    width: wp(56),
    backgroundColor: '#E0E0E0',
    borderRadius: wp(28),
    resizeMode: 'cover',
  },
  addButton: {
    position: 'absolute',
    bottom: -hp(2),
    alignSelf: 'center',
    backgroundColor: Colors.appBackground,
    height: hp(4.5),
    paddingHorizontal: wp(4),
    borderRadius: wp(6),
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  addButtonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: wp(2),
  },
  addButtonIcon: {
    fontSize: wp(3.5),
    color: Colors.appBackground,
  },
  addButtonText: {
    fontSize: wp(3.5),
    fontFamily: FONT_FAMILY.SEMI_BOLD,
    color: Colors.title,
  },
});
