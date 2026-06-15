// steps/Step2_DescribeIdea.tsx
import { StyleSheet, View } from 'react-native';
import React, { useState } from 'react';
import { StepProps } from '../../types/business.types';
import AuthHeader from '../../../../shared/components/AppHeader/AuthHeader';
import AppInput from '../../../../shared/ui/Input/AppInput';
import { FONT_FAMILY } from '../../../../app/constants/typography';
import { hp, wp } from '../../../../shared/utils/responsive';
import RadioLineSelection from './RadioLineSelection'; // Make sure this path is correct
import { globalStyles } from '../../../../shared/ui/styles/globalStyles';
import checkRole from '../checkRole';

const Step13_AnyExp: React.FC<StepProps> = ({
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
      <>
        {!isPartner && (
          <View style={{ height: hp(24) }}>
            <RadioLineSelection
              options={contentData}
              selectedValue={selectedYears}
              onSelect={handleYearSelect}
              containerStyle={styles.radioContainer}
            />
          </View>
        )}

        {!isPartner && <AuthHeader title="Describe Your Background" />}
        <AppInput
          placeholder={isPartner?'When I Help A Spaza Shop Get Mealie Meal At Better Prices, They Sell It Cheaper To Families. Everyone Benefits.':"I Ran A Chain Of Grocery Stores For 25 Years. I Started From One Small Shop In Soweto"}
          isDescription={true}
        />
      </>
    </View>
  );
};

export default Step13_AnyExp;

const styles = StyleSheet.create({
  yearsSection: {
    marginTop: hp(1),
  },
  radioContainer: {
    marginTop: -hp(2),
  },
});
