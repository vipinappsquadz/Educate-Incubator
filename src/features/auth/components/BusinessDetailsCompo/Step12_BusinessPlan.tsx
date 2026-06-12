// steps/Step12_BusinessPlan.tsx
import { StyleSheet, View, TextInput } from 'react-native';
import React from 'react';
import { StepProps } from '../../types/business.types';
import AuthHeader from '../../../../shared/components/AppHeader/AuthHeader';
import { hp, wp } from '../../../../shared/utils/responsive';
import { Colors } from '../../../../app/constants/colors';
import { FONT_FAMILY } from '../../../../app/constants/typography';
import { globalStyles } from '../../../../shared/ui/styles/globalStyles';

const Step12_BusinessPlan: React.FC<StepProps> = ({ data, onChange }) => {
  return (
    <View style={globalStyles.container}>
      {/* <AuthHeader
        title="Share Your Business Plan"
        subtitle="Tell us about your future plans"
      /> */}

      <TextInput
        style={styles.textArea}
        placeholder="Describe your business plan, goals, and vision..."
        placeholderTextColor={Colors.placeholder || '#999'}
        value={data.businessPlan || ''}
        onChangeText={text => onChange({ businessPlan: text })}
        multiline
        numberOfLines={8}
        textAlignVertical="top"
      />
    </View>
  );
};

export default Step12_BusinessPlan;

const styles = StyleSheet.create({
  textArea: {
    borderWidth: 1,
    borderColor: Colors.border || '#E5E5E5',
    borderRadius: wp(3),
    padding: wp(4),
    fontSize: wp(3.5),
    fontFamily: FONT_FAMILY.REGULAR,
    color: Colors.title || '#000',
    minHeight: hp(20),
    backgroundColor: Colors.lightgrey || '#f9f9f9',
    textAlignVertical: 'top',
    marginTop: hp(2),
  },
});
