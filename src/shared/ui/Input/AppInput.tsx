import React from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  TextInputProps,
  Image,
} from 'react-native';

import { hp, wp } from '../../utils/responsive';
import { FONT_FAMILY } from '../../../app/constants/typography';
import { Colors } from '../../../app/constants/colors';

type Props = TextInputProps & {
  label?: string;
  isPhone?: boolean;
  countryCode?: string;
  flag?: any;
};

const AppInput = ({
  label,
  isPhone = false,
  countryCode = '+91',
  flag,
  ...props
}: Props) => {
  return (
    <View style={styles.container}>
      {label ? <Text style={styles.label}>{label}</Text> : null}

      <View style={styles.inputContainer}>
        {isPhone && (
          <>
            <View style={styles.phoneLeftContainer}>
              <Image source={flag} style={styles.flag} />

              <Text style={styles.countryCode}>{countryCode}</Text>
            </View>

            <View style={styles.divider} />
          </>
        )}

        <TextInput
          placeholderTextColor={Colors.placeholder}
          {...props}
          style={[styles.input, isPhone && styles.phoneInput, props.style]}
        />
      </View>
    </View>
  );
};

export default AppInput;

const styles = StyleSheet.create({
  container: {
    marginBottom: hp('1.8%'),
  },

  label: {
    fontSize: wp('3.2%'),
    fontFamily: FONT_FAMILY?.MEDIUM,
    color: Colors.title,
    marginBottom: hp('1%'),
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: wp(20),
    backgroundColor: Colors.appBackground,
    height: hp('6%'),
    paddingHorizontal: wp('3.5%'),
  },

  phoneLeftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  flag: {
    width: wp('6%'),
    height: wp('6%'),
    borderRadius: wp('3%'),
    marginRight: wp('2%'),
  },

  countryCode: {
    fontSize: wp('3.8%'),
    color: Colors.title,
    fontFamily: FONT_FAMILY?.MEDIUM,
  },

  divider: {
    width: 1.5,
    height: hp('6%'),
    backgroundColor: Colors.border,
    marginHorizontal: wp('3%'),
  },

  input: {
    flex: 1,
    color: Colors.title,
    fontSize: wp('3.8%'),
    fontFamily: FONT_FAMILY?.REGULAR,
    paddingVertical: 0,
  },

  phoneInput: {
    paddingLeft: 0,
  },
});
