// steps/Step1_YourIdea.tsx
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import React, { useState } from 'react';
import { StepProps } from '../../types/business.types';
import AuthHeader from '../../../../shared/components/AppHeader/AuthHeader';
import {
  Sprout,
  ShoppingBag,
  UtensilsCrossed,
  Factory,
  Cpu,
  Car,
  GraduationCap,
  Heart,
  HardHat,
  Palette,
  Users,
} from 'lucide-react-native';
import { hp, wp } from '../../../../shared/utils/responsive';
import { Colors } from '../../../../app/constants/colors';
import { FONT_FAMILY } from '../../../../app/constants/typography';
import { globalStyles } from '../../../../shared/ui/styles/globalStyles';
import { Check, Plus } from '../../../../assets/icons';

const Step1_YourIdea: React.FC<StepProps> = ({ data, onChange }) => {
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [customOption, setCustomOption] = useState('');

  const businessTypes = [
    { id: 'agriculture', label: 'Agriculture / Farming', icon: Sprout },
    { id: 'food', label: 'Food & Catering', icon: UtensilsCrossed },
    { id: 'Retail', label: 'Retail / Shop', icon: UtensilsCrossed },
    { id: 'transportation', label: 'Transportation', icon: Car },
    { id: 'manufacturing', label: 'Manufacturing / Production', icon: Factory },
    { id: 'technology', label: 'Technology', icon: Cpu },
    {
      id: 'Construction',
      label: 'Construction / Building',
      icon: GraduationCap,
    },
    { id: 'Beauty', label: 'Beauty & Hair', icon: Heart },
    { id: 'Clothing', label: 'Clothing & Sewing', icon: HardHat },
    { id: 'creative', label: 'Creative Services', icon: Palette },
    { id: 'Cleaning', label: 'Cleaning Services', icon: Users },
    { id: 'Repairs', label: 'Repairs & Maintenance', icon: Users },
    { id: 'Education', label: 'Education / Training', icon: Users },
    { id: 'Healthcare', label: 'Healthcare', icon: Users },
    { id: 'Others', label: 'Other', icon: Users },
  ];

  // Multi-select handler
  const handleSelectOption = (optionId: string, optionLabel: string) => {
    if (showCustomInput) {
      setShowCustomInput(false);
      setCustomOption('');
    }

    // Get current selected IDs array
    const currentSelectedIds = data.selectedBusinessTypeIds || [];
    const currentSelectedLabels = data.businessTypes || [];

    let newSelectedIds: string[];
    let newSelectedLabels: string[];

    if (currentSelectedIds.includes(optionId)) {
      // Remove if already selected
      newSelectedIds = currentSelectedIds.filter(id => id !== optionId);
      newSelectedLabels = currentSelectedLabels.filter(
        (label: string) => label !== optionLabel,
      );
    } else {
      // Add if not selected
      newSelectedIds = [...currentSelectedIds, optionId];
      newSelectedLabels = [...currentSelectedLabels, optionLabel];
    }

    onChange({
      selectedBusinessTypeIds: newSelectedIds,
      businessTypes: newSelectedLabels,
    });
  };

  const handleAddCustomOption = () => {
    setShowCustomInput(true);
    // Don't clear existing selections when adding custom option
  };

  const handleSaveCustomOption = () => {
    if (customOption.trim()) {
      const currentSelectedIds = data.selectedBusinessTypeIds || [];
      const currentSelectedLabels = data.businessTypes || [];

      onChange({
        selectedBusinessTypeIds: [...currentSelectedIds, 'custom'],
        businessTypes: [...currentSelectedLabels, customOption.trim()],
      });
      setShowCustomInput(false);
      setCustomOption('');
    }
  };

  const isOptionSelected = (optionId: string) => {
    return (data.selectedBusinessTypeIds || []).includes(optionId);
  };

  return (
    <ScrollView
      style={globalStyles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.contentContainer}
    >
      {/* <AuthHeader
        title={'What Type Of Business\nDo You Run?'}
        subtitle="Select the category that fits best."
      /> */}

      <View style={styles.optionsGrid}>
        {businessTypes?.map(type => {
          const isSelected = isOptionSelected(type.id);

          return (
            <TouchableOpacity
              key={type.id}
              style={[
                styles.optionCard,
                isSelected && styles.optionCardSelected,
              ]}
              onPress={() => handleSelectOption(type.id, type.label)}
              activeOpacity={0.7}
            >
              {!isSelected ? (
                <Plus height={15} width={15} style={{ marginRight: 5 }} />
              ) : (
                <Check height={15} width={15} style={{ marginRight: 5 }} />
              )}

              <Text
                style={[
                  styles.optionLabel,
                  isSelected && styles.optionLabelSelected,
                ]}
                numberOfLines={2}
              >
                {type.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </ScrollView>
  );
};

export default Step1_YourIdea;

const styles = StyleSheet.create({
  contentContainer: {
    paddingBottom: hp(4),
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    marginHorizontal: -wp(1.5),
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.lightgrey,
    borderRadius: wp(10),
    paddingVertical: hp(1),
    paddingHorizontal: wp(3.5),
    marginHorizontal: wp(1.5),
    marginBottom: hp(1.5),
    alignSelf: 'flex-start',
  },
  optionCardSelected: {
    backgroundColor: Colors.title,
  },
  iconText: {
    fontSize: wp(4),
    marginRight: 5,
  },
  optionLabel: {
    fontSize: wp(3),
    color: Colors.title,
    flexShrink: 1,
    fontFamily: FONT_FAMILY.REGULAR,
  },
  optionLabelSelected: {
    color: Colors.appBackground,
  },
});
