// steps/Step10_MonthlyEarnings.tsx
import { StyleSheet, View } from 'react-native';
import React, { useState } from 'react';
import { StepProps } from '../../types/business.types';
import AuthHeader from '../../../../shared/components/AppHeader/AuthHeader';
import RadioLineSelection from './RadioLineSelection';
import { globalStyles } from '../../../../shared/ui/styles/globalStyles';
import { hp } from '../../../../shared/utils/responsive';

const Step10_MonthlyEarnings: React.FC<StepProps> = ({ data, onChange }) => {
  const [selectedOption, setSelectedOption] = useState<string>(
    data.monthlyEarnings || '',
  );

  const earningsOptions = [
    { id: '0-1000', label: 'Less Than R 5,000' },
    { id: '5000-10000', label: '₹5,000 - R 15,000' },
    { id: '10000-25000', label: '₹15,000 - R 50,000' },
    { id: '25000-50000', label: 'More Than R 50,000' },
    { id: '50000-100000', label: 'I Prefer Not To Say' },
  ];

  const handleSelect = (optionId: string, optionLabel: string) => {
    setSelectedOption(optionId);
    onChange({ monthlyEarnings: optionLabel });
  };

  return (
    <View style={globalStyles.container}>
      {/* <AuthHeader
        title="How Much Does Your Business Earn Per Month?"
        subtitle="Tell us how your work supports your community."
      /> */}

      <RadioLineSelection
        options={earningsOptions}
        selectedValue={selectedOption}
        onSelect={handleSelect}
        containerStyle={styles.radioContainer}
      />
    </View>
  );
};

export default Step10_MonthlyEarnings;

const styles = StyleSheet.create({
  radioContainer: {
    marginTop: -hp(1),
  },
});
