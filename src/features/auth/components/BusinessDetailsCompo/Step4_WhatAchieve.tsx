// steps/Step4_WhatAchieve.tsx
import { StyleSheet, View } from 'react-native';
import React, { useState } from 'react';
import { StepProps } from '../../types/business.types';
import AuthHeader from '../../../../shared/components/AppHeader/AuthHeader';
import { hp } from '../../../../shared/utils/responsive';
import RadioLineSelection from './RadioLineSelection'; // Import the reusable component

const Step4_WhatAchieve: React.FC<StepProps> = ({ data, onChange,contentData }) => {
  const [selectedOption, setSelectedOption] = useState<string>(data.teamSize || '');

  const teamOptions = [
    { id: 'alone', label: 'I Work Alone' },
    { id: 'family', label: 'Family Members Help Me' },
    { id: '1-5', label: 'I Have A Small Team (1-5 People)' },
    { id: '5+', label: 'I Have Many Workers (5+ People)' },
    { id: 'how', label: 'How Many People Work With You Now?' },
  ];

  const handleSelect = (optionId: string) => {
    setSelectedOption(optionId);
    onChange({ teamSize: optionId });
  };

  return (
    <View style={styles.container}>
      {/* <AuthHeader
        title='Who Works With You?'
        subtitle='Tell us about the people in your business.'
      /> */}

      <RadioLineSelection
        options={contentData}
        selectedValue={selectedOption}
        onSelect={handleSelect}
        containerStyle={styles.radioContainer}
      />
    </View>
  );
};

export default Step4_WhatAchieve;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  radioContainer: {
    marginTop: -hp(1),
  },
});