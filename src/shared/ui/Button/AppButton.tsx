import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from 'react-native';

import { hp, wp, moderateScale } from '../../utils/responsive';
import { FONT_FAMILY } from '../../../app/constants/typography';
import { Colors } from '../../../app/constants/colors';

type Props = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  backgroundColor?: string;
  textColor?: string;
  border?: boolean;
  bordercolor?:string;
};

const AppButton = ({
  title,
  onPress,
  disabled = false,
  loading = false,
  style,
  textStyle,
  backgroundColor = Colors.btnBackground,
  textColor = Colors.appBackground,
  border = false,
  bordercolor='#fff'
}: Props) => {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      disabled={disabled || loading}
      onPress={onPress}
      style={[
        styles.button,
        {
          backgroundColor,
          opacity: disabled ? 0.6 : 1,
          borderWidth: border ? 1 : 0,
          borderColor:border?bordercolor:"#fff"
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <Text
          style={[
            styles.text,
            {
              color: textColor,
            },
            textStyle,
          ]}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

export default AppButton;

const styles = StyleSheet.create({
  button: {
    marginBottom: hp('2.5%'),
    borderRadius: wp(30),
    overflow: 'hidden',
    paddingVertical: hp('1.6%'),
    backgroundColor: Colors.btnBackground,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: wp('4%'),
    fontFamily: FONT_FAMILY?.SEMI_BOLD,
  },
});
