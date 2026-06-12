// components/BusinessDetailsCompo/RadioLineSelection.tsx
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { hp, wp } from '../../../../shared/utils/responsive';
import { Colors } from '../../../../app/constants/colors';
import { FONT_FAMILY } from '../../../../app/constants/typography';
import { globalStyles } from '../../../../shared/ui/styles/globalStyles';

export interface RadioOption {
  id: string;
  label: string;
}

interface RadioLineSelectionProps {
  options: RadioOption[];
  selectedValue?: string; // For single select
  selectedValues?: string[]; // For multi select
  onSelect: (id: string, label: string, isSelected?: boolean) => void;
  containerStyle?: object;
  multiSelect?: boolean;
}

const RadioLineSelection: React.FC<RadioLineSelectionProps> = ({
  options,
  selectedValue,
  selectedValues = [],
  onSelect,
  containerStyle,
  multiSelect = false,
}) => {
  const handlePress = (option: RadioOption) => {
    if (multiSelect) {
      const isSelected = selectedValues.includes(option.id);
      onSelect(option.id, option.label, !isSelected);
    } else {
      onSelect(option.id, option.label);
    }
  };

  const isSelected = (optionId: string) => {
    if (multiSelect) {
      return selectedValues.includes(optionId);
    }
    return selectedValue === optionId;
  };

  return (
    <View style={[globalStyles.container, containerStyle]}>
      {options.map((option, index) => (
        <TouchableOpacity
          key={option.id}
          style={[
            styles.optionRow,
            index !== options.length - 1 && styles.bottomBorder
          ]}
          onPress={() => handlePress(option)}
          activeOpacity={0.7}
        >
          <Text style={styles.optionLabel}>{option.label}</Text>
          <View style={styles.radioContainer}>
            {isSelected(option.id) && (
              <View style={styles.radioSelected} />
            )}
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default RadioLineSelection;

const styles = StyleSheet.create({
  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: hp(1.5),
    paddingHorizontal: wp(2),
  },
  bottomBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.border || '#E5E5E5',
  },
  optionLabel: {
    fontSize: wp(3.5),
    fontFamily: FONT_FAMILY.MEDIUM,
    color: Colors.title || '#000',
    flex: 1,
    marginRight: wp(2),
  },
  radioContainer: {
    width: wp(5),
    height: wp(5),
    borderRadius: wp(2.5),
    borderWidth: 2,
    borderColor: Colors.border || '#999',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  radioSelected: {
    width: wp(3),
    height: wp(3),
    borderRadius: wp(1.5),
    backgroundColor: Colors.btnBackground || '#4A90E2',
  },
});