import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { hp, wp } from '../../utils/responsive';
import { FONT_FAMILY } from '../../../app/constants/typography';
import { Colors } from '../../../app/constants/colors';

type Props = {
  title: string;
  subtitle?: string;
  font?: string;
};

const AuthHeader = ({ title, subtitle, font = FONT_FAMILY?.BOLD }: Props) => {
  return (
    <View style={styles.container}>
      <Text style={[styles.title, { fontFamily: font }]} >{title}</Text>

      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
};

export default AuthHeader;

const styles = StyleSheet.create({
  container: {
    marginBottom: hp('2.5%'),
    marginTop: hp(0.5),
  },

  title: {
    fontSize: wp('6%'),

    color: Colors.title,
    marginBottom: hp('1%'),
  },

  subtitle: {
    fontSize: wp('3.8%'),
    fontFamily: FONT_FAMILY?.REGULAR || 'System',
    color: Colors.subtitle,
    lineHeight: hp(2.7),
  },
});
