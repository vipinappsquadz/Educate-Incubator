// steps/Step2_DescribeIdea.tsx
import { StyleSheet, View } from 'react-native';
import React, { useState } from 'react';
import { StepProps } from '../../types/business.types';
import AuthHeader from '../../../../shared/components/AppHeader/AuthHeader';
import AppInput from '../../../../shared/ui/Input/AppInput';
import { FONT_FAMILY } from '../../../../app/constants/typography';
import { hp } from '../../../../shared/utils/responsive';
import RadioLineSelection from './RadioLineSelection'; // Make sure this path is correct
import { globalStyles } from '../../../../shared/ui/styles/globalStyles';
import checkRole from '../checkRole';

const Step2_DescribeIdea: React.FC<StepProps> = ({
  data,
  onChange,
  contentData,
}) => {
  const role = contentData?.[0]?.type;
  const {
    isNewEntrepreneur,
    isMentor,
    isInvestor,
    isPartner,
    isSmallBusinessOwner,
  } = checkRole(role);

  const [selectedYears, setSelectedYears] = useState<string>(
    data.businessYears || '',
  );

  const yearsOptions = [
    { id: '0-1', label: 'No Experience Yet' },
    { id: '1-3', label: 'I Have Some Skills But Never Ran A Business' },
    { id: '3-5', label: 'I Have Tried Before But Stopped' },
    { id: '5-10', label: 'I Have Worked For Someone In This Field' },
    { id: '10+', label: 'If yes, tell us more: (optional)' },
  ];

  const handleYearSelect = (yearId: string) => {
    setSelectedYears(yearId);
    onChange({ businessYears: yearId });
  };


  return (
    <View style={globalStyles.container}>
      <AppInput
        label={!isNewEntrepreneur ? 'Business Name (Optional)' : ''}
        placeholder="Ex: Diana's Boutique"
        value={data?.businessName || ''}
        isDescription={isNewEntrepreneur}
        numberOfLines={6}
        onChangeText={(text: string) => onChange({ businessName: text })}
      />

      {!isNewEntrepreneur && (
        <>
          <AppInput
            label="What do you sell or do?"
            placeholder="Ex: Women's clothing and accessories"
            value={data?.businessDescription || ''}
            onChangeText={(text: string) =>
              onChange({ businessDescription: text })
            }
          />

          <View style={styles.yearsSection}>
            <AuthHeader
              title={'How Many Years Have You Been Running'}
              font={FONT_FAMILY.MEDIUM}
            />
          </View>
          <RadioLineSelection
            options={yearsOptions}
            selectedValue={selectedYears}
            onSelect={handleYearSelect}
            containerStyle={styles.radioContainer}
          />
        </>
      )}
    </View>
  );
};

export default Step2_DescribeIdea;

const styles = StyleSheet.create({
  yearsSection: {
    marginTop: hp(1),
  },
  radioContainer: {
    marginTop: -hp(2),
  },
});
