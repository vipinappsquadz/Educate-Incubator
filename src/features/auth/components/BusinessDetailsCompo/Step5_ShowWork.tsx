// steps/Step5_ShowWork.tsx
import { StyleSheet, View } from 'react-native';
import React, { useState } from 'react';
import { StepProps } from '../../types/business.types';
import AuthHeader from '../../../../shared/components/AppHeader/AuthHeader';
import RadioLineSelection from './RadioLineSelection';
import { globalStyles } from '../../../../shared/ui/styles/globalStyles';
import { hp } from '../../../../shared/utils/responsive';

const Step5_ShowWork: React.FC<StepProps> = ({ data, onChange,contentData }) => {
  const [selectedOption, setSelectedOption] = useState<string>(data.projectStage || '');

  const options = [
    { id: 'Location', label: 'They Come To My Location' },
    { id: 'Deliver', label: 'I Deliver To Them' },
    { id: 'WhatsApp', label: 'Through WhatsApp' },
    { id: 'Mouth', label: 'Word Of Mouth' },
    { id: 'Social', label: 'Social Media' },
    { id: 'Online', label: 'Online / Website' }
  ];

  const handleSelect = (optionId: string, optionLabel: string) => {
    setSelectedOption(optionId);
    onChange({ projectStage: optionLabel });
  };

  return (
    <View style={globalStyles.container}>
      {/* <AuthHeader
        title='How Do Customers Find You?'
        subtitle='Tell us how people buy from you'
      /> */}

      <RadioLineSelection
        options={contentData}
        selectedValue={selectedOption}
        onSelect={handleSelect}
        containerStyle={{marginTop: -hp(1),}}
      />
    </View>
  );
};

export default Step5_ShowWork;
