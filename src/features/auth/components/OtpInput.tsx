// components/OtpInput.tsx
import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Keyboard,
  Platform,
  Text,
} from 'react-native';
import { hp, wp, moderateScale } from '../../../shared/utils/responsive';
import { FONT_FAMILY } from '../../../app/constants/typography';
import { Colors } from '../../../app/constants/colors';
import AppButton from '../../../shared/ui/Button/AppButton';

interface OtpInputProps {
  length?: number;
  onOtpComplete: (otp: string) => void;
  onOtpChange?: (otp: string) => void;
  autoFocus?: boolean;
  disabled?: boolean;
  error?: boolean;
  errorMessage?: string;
  timer?: number;
  onResend?: () => void;
}

export const OtpInput: React.FC<OtpInputProps> = ({
  length = 6,
  onOtpComplete,
  onOtpChange,
  autoFocus = true,
  disabled = false,
  error = false,
  timer,
  onResend,
}) => {
  const [otp, setOtp] = useState<string[]>(Array(length).fill(''));
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const [countdown, setCountdown] = useState(timer || 0);
  const inputRefs = useRef<(TextInput | null)[]>([]);
  const [isOtpComplete, setIsOtpComplete] = useState(false);

  useEffect(() => {
    if (timer && timer > 0) {
      const interval = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleChangeText = (text: string, index: number) => {
    if (disabled) return;

    // Allow only numbers
    const numericText = text.replace(/[^0-9]/g, '');

    const newOtp = [...otp];
    newOtp[index] = numericText;
    setOtp(newOtp);

    const otpValue = newOtp.join('');

    onOtpChange?.(otpValue);

    // Enable button only when OTP complete
    const completed = otpValue.length === length && !newOtp.includes('');

    setIsOtpComplete(completed);

    // Move to next input
    if (numericText.length === 1 && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    // OTP complete callback
    if (completed) {
      Keyboard.dismiss();
      onOtpComplete(otpValue);
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    // Move to previous input on backspace
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleFocus = (index: number) => {
    setFocusedIndex(index);
  };

  const handleBlur = () => {
    setFocusedIndex(null);
  };

  const handlePaste = (text: string) => {
    if (disabled) return;

    // Allow only numbers
    const cleanText = text.replace(/[^0-9]/g, '');

    const pastedOtp = cleanText.slice(0, length).split('');

    const newOtp = [...otp];

    for (let i = 0; i < pastedOtp.length; i++) {
      newOtp[i] = pastedOtp[i];
    }

    setOtp(newOtp);

    const otpValue = newOtp.join('');

    onOtpChange?.(otpValue);

    const completed = otpValue.length === length && !newOtp.includes('');

    setIsOtpComplete(completed);

    if (completed) {
      onOtpComplete(otpValue);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs
      .toString()
      .padStart(2, '0')}`;
  };

  return (
    <View style={styles.container}>
      <View style={styles.otpContainer}>
        {otp.map((digit, index) => (
          <React.Fragment key={index}>
            <View style={styles.inputWrapper}>
              <TextInput
                ref={ref => {
                  inputRefs.current[index] = ref;
                }}
                style={[
                  styles.otpInput,
                  error && styles.otpInputError,
                  disabled && styles.otpInputDisabled,
                ]}
                value={digit}
                onChangeText={text => handleChangeText(text, index)}
                onKeyPress={e => handleKeyPress(e, index)}
                onFocus={() => handleFocus(index)}
                onBlur={handleBlur}
                keyboardType="number-pad"
                maxLength={1}
                editable={!disabled}
                selectTextOnFocus
              />
            </View>

            {index !== length - 1 && <View style={styles.divider} />}
          </React.Fragment>
        ))}
      </View>

      {error && (
        <Text style={styles.errorText}>Invalid OTP. Please try again.</Text>
      )}

      {countdown > 0 && onResend && (
        <>
          <View style={styles.resendContainer}>
            <Text style={styles.resendText}>
              Resend code in {formatTime(countdown)}
            </Text>
          </View>
        </>
      )}

      <View style={{ width: wp(92), marginTop: hp(3.2) }}>
        <AppButton
          title={countdown === 0 ? 'Resend Code' : 'Continue'}
          onPress={
            countdown === 0 ? onResend! : () => onOtpComplete(otp.join(''))
          }
          disabled={countdown !== 0 && !isOtpComplete}
          backgroundColor={
            countdown === 0
              ? Colors.arrowBack
              : !isOtpComplete
              ? '#CFCFCF'
              : Colors.primary
          }
          textColor={countdown === 0 ? Colors.title : '#FFFFFF'}
        />
      </View>
      <Text style={styles.mail}>Wrong Email?</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    width: '100%',
  },

  otpContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '90%',
    borderWidth: 1.5,
    borderColor: Colors.border || '#E0E0E0',
    borderRadius: wp(14),
    overflow: 'hidden',
    backgroundColor: '#fff',
  },

  inputWrapper: {
    width: `${100 / 6}%`, // or flex: 1 if dynamic
    alignItems: 'center',
    justifyContent: 'center',
  },

  otpInput: {
    width: '100%',
    height: wp('12%'),
    textAlign: 'center',
    fontSize: wp('6%'),
    fontFamily: FONT_FAMILY?.MEDIUM || 'System',
    color: Colors.title || '#000000',
    backgroundColor: 'transparent',
  },

  divider: {
    width: 1,
    height: '100%',
    backgroundColor: Colors.border || '#E0E0E0',
  },

  otpInputError: {
    color: 'red',
  },

  otpInputDisabled: {
    opacity: 0.5,
  },

  lastInput: {
    borderRightWidth: 0,
  },

  errorText: {
    color: 'red',
    fontSize: wp('3.5%'),
    marginTop: hp('1%'),
    fontFamily: FONT_FAMILY?.REGULAR,
  },

  resendContainer: {
    marginTop: hp('2%'),
  },

  resendText: {
    fontSize: wp('3.5%'),
    color: Colors.subtitle || '#666666',
    fontFamily: FONT_FAMILY?.REGULAR,
  },

  resendLink: {
    fontSize: wp('3.5%'),
    color: Colors.btnBackground || '#000000',
    fontFamily: FONT_FAMILY?.MEDIUM,
    textDecorationLine: 'underline',
    marginTop: hp('2%'),
  },
  mail: {
    alignSelf: 'center',
    fontSize: wp(4),
    fontFamily: FONT_FAMILY.MEDIUM,
    color: Colors.primary,
  },
});
