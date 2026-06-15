// steps/Step9_Support.tsx
import { StyleSheet, View, TextInput } from 'react-native';
import React from 'react';
import { StepProps } from '../../types/business.types';
import { Colors } from '../../../../app/constants/colors';
import { hp, wp } from '../../../../shared/utils/responsive';
import { FONT_FAMILY } from '../../../../app/constants/typography';
import { globalStyles } from '../../../../shared/ui/styles/globalStyles';
import checkRole from '../checkRole';
import AppInput from '../../../../shared/ui/Input/AppInput';

const Step9_Support: React.FC<StepProps> = ({
  data,
  onChange,
  contentData,
}) => {
  const role = contentData?.[0]?.type;
  const { isNewEntrepreneur } = checkRole(role);

  return (
    <View style={globalStyles.container}>
      {role === 'No New Entrepreneur' && (
        <AppInput
          label="Enter Your Location"
          placeholder="Ex : Diana"
          value={data.operateFrom}
          onChangeText={text => onChange({ operateFrom: text })}
        />
      )}
      {role !== 'No New Entrepreneur' && (
        <>
          {isNewEntrepreneur ? (
            <AppInput
              // label="Enter Your Location"
              placeholder="If I Open A Bakery, I Can Hire 3 People From My Street And Sell Affordable Breads To Families"
              isDescription={true}
              value={data.supportDetails}
              onChangeText={text => onChange({ supportDetails: text })}
            />
          ) : (
            <TextInput
              style={styles.textArea}
              placeholder="Example: I Provide Affordable Fresh Vegetables To Families.I Also Given Work To My Niece Who Was Unemployed. "
              placeholderTextColor={Colors.placeholder || '#999'}
              value={data.supportDetails}
              onChangeText={text => onChange({ supportDetails: text })}
              multiline
              numberOfLines={6}
              textAlignVertical="top"
            />
          )}
        </>
      )}
    </View>
  );
};

export default Step9_Support;

const styles = StyleSheet.create({
  textArea: {
    borderWidth: 1,
    borderColor: Colors.border || '#E5E5E5',
    borderRadius: wp(3),
    padding: wp(4),
    fontSize: wp(3.2),
    fontFamily: FONT_FAMILY.REGULAR,
    color: Colors.title || '#000',
    minHeight: hp(12),
    textAlignVertical: 'top',
    marginTop: -hp(1),
  },
});
