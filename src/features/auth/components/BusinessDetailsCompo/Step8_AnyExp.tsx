// steps/Step8_AnyExp.tsx
import { StyleSheet, View } from 'react-native';
import React, { useState } from 'react';
import { StepProps } from '../../types/business.types';
import AuthHeader from '../../../../shared/components/AppHeader/AuthHeader';
import RadioLineSelection from './RadioLineSelection';
import { globalStyles } from '../../../../shared/ui/styles/globalStyles';
import { hp } from '../../../../shared/utils/responsive';

const Step8_AnyExp: React.FC<StepProps> = ({ data, onChange }) => {
  const [selectedOption, setSelectedOption] = useState<string>(data.whatAchieve || '');

  const achieveOptions = [
    { id: 'Grow', label: 'Grow My Business Bigger' },
    { id: 'Earn', label: 'Earn More Money' },
    { id: 'Hire', label: 'Hire More People' },
    { id: 'Location', label: 'Open A Second Location' },
    { id: 'Sell', label: 'Sell To Bigger Customers' },
    { id: 'Learn', label: 'Learn New Business Skills' },
    { id: 'Serve', label: 'Serve More People In My Community' },
  ];

  const handleSelect = (optionId: string, optionLabel: string) => {
    setSelectedOption(optionId);
    onChange({ whatAchieve: optionLabel });
  };

  return (
    <View style={globalStyles.container}>
      {/* <AuthHeader
        title='What Do You Want To Achieve?'
        subtitle='Choose what matters most to you.'
      /> */}

      <RadioLineSelection
        options={achieveOptions}
        selectedValue={selectedOption}
        onSelect={handleSelect}
        containerStyle={{marginTop: -hp(1),}}
      />
    </View>
  );
};

export default Step8_AnyExp;

