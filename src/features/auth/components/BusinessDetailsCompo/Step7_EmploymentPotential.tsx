// steps/Step7_EmploymentPotential.tsx
import { StyleSheet, View } from 'react-native';
import React, { useState } from 'react';
import { StepProps } from '../../types/business.types';
import AuthHeader from '../../../../shared/components/AppHeader/AuthHeader';
import RadioLineSelection from './RadioLineSelection';
import { globalStyles } from '../../../../shared/ui/styles/globalStyles';
import { hp } from '../../../../shared/utils/responsive';

const Step7_EmploymentPotential: React.FC<StepProps> = ({ data, onChange }) => {
  const [selectedOption, setSelectedOption] = useState<string>(data.employmentPotential || '');

  const employmentOptions = [
    { id: '0', label: 'None -- I Want To Stay Small' },
    { id: '1-2', label: '1 - 3 More People' },
    { id: '3-5', label: '4 - 10 More People' },
    { id: '6-10', label: 'More Than 10 People' },
  ];

  const handleSelect = (optionId: string, optionLabel: string) => {
    setSelectedOption(optionId);
    onChange({ employmentPotential: optionLabel });
  };

  return (
    <View style={globalStyles.container}>
      {/* <AuthHeader
        title="Employment Potential"
        subtitle="If Your Business Grows, How Many More People Could You Hire?"
      /> */}

      <RadioLineSelection
        options={employmentOptions}
        selectedValue={selectedOption}
        onSelect={handleSelect}
        containerStyle={styles.radioContainer}
      />
    </View>
  );
};

export default Step7_EmploymentPotential;

const styles = StyleSheet.create({
  radioContainer: {
    marginTop: -hp(1),
  },
});