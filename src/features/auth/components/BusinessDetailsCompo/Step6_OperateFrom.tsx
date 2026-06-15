// steps/Step6_OperateFrom.tsx
import { StyleSheet, View, TextInput } from 'react-native';
import React, { useState } from 'react';
import { StepProps } from '../../types/business.types';
import AuthHeader from '../../../../shared/components/AppHeader/AuthHeader';
import RadioLineSelection from './RadioLineSelection';
import { globalStyles } from '../../../../shared/ui/styles/globalStyles';
import { hp } from '../../../../shared/utils/responsive';

const Step6_OperateFrom: React.FC<StepProps> = ({ data, onChange,contentData }) => {
  const [selectedOptions, setSelectedOptions] = useState<string[]>(
    data.businessGrowthNeeds || []
  );
  const [customOption, setCustomOption] = useState<string>(
    data.customGrowthNeed || ''
  );

  const growthOptions = [
    { id: 'Customers', label: 'More Customers' },
    { id: 'Funding', label: 'Funding / Investment' },
    { id: 'Mentorship', label: 'Mentorship & Business Advice' },
    { id: 'Suppliers', label: 'Better Suppliers / Better Price' },
    { id: 'Equipment', label: 'Equipment & Tools' },
    { id: 'Transport', label: 'Transport / Delivery' },
    { id: 'Marketing', label: 'Marketing & Advertising' },
    { id: 'Technology', label: 'Technology / Internet' },
    { id: 'Workspace', label: 'Bigger Workspace' },
  ];

  const handleSelect = (optionId: string, label: string, isSelected?: boolean) => {
    let newSelected: string[];
    let newLabels: string[];

    if (isSelected) {
      newSelected = [...selectedOptions, optionId];
      newLabels = [...(data.businessGrowthLabels || []), label];
    } else {
      newSelected = selectedOptions.filter(id => id !== optionId);
      newLabels = (data.businessGrowthLabels || []).filter(l => l !== label);
    }

    setSelectedOptions(newSelected);
    onChange({
      businessGrowthNeeds: newSelected,
      businessGrowthLabels: newLabels,
    });
  };

  const handleCustomOptionChange = (text: string) => {
    setCustomOption(text);
    onChange({ customGrowthNeed: text });
  };

  return (
    <View style={globalStyles.container}>
      {/* <AuthHeader
        title={'What Would Help Your\nBusiness Grow?'}
        subtitle="Choose all that apply."
      /> */}

      <RadioLineSelection
        options={contentData}
        selectedValues={selectedOptions}
        onSelect={handleSelect}
        multiSelect={true}
        containerStyle={{marginTop: -hp(1),}}
      />

    </View>
  );
};

export default Step6_OperateFrom;
