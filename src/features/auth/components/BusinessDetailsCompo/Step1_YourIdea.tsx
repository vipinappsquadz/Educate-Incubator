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
  Plus,
} from 'lucide-react-native';
import { hp,wp } from '../../../../shared/utils/responsive';

const Step1_YourIdea: React.FC<StepProps> = ({ data, onChange }) => {
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [customOption, setCustomOption] = useState('');

  const businessTypes = [
    { id: 'agriculture', label: 'Agriculture', icon: Sprout },
    { id: 'retail', label: 'Retail', icon: ShoppingBag },
    { id: 'food', label: 'Food & Catering', icon: UtensilsCrossed },
    { id: 'transportation', label: 'Transportation', icon: Car },
    { id: 'manufacturing', label: 'Manufacturing', icon: Factory },
    { id: 'technology', label: 'Technology', icon: Cpu },
    { id: 'education', label: 'Education', icon: GraduationCap },
    { id: 'healthcare', label: 'Healthcare', icon: Heart },
    { id: 'construction', label: 'Construction', icon: HardHat },
    { id: 'creative', label: 'Creative Services', icon: Palette },
    { id: 'social', label: 'Social impact', icon: Users },
  ];

  const handleSelectOption = (optionId: string, optionLabel: string) => {
    if (showCustomInput) {
      setShowCustomInput(false);
      setCustomOption('');
    }

    onChange({
      businessType: optionLabel,
      selectedBusinessTypeId: optionId,
    });
  };

  const handleAddCustomOption = () => {
    setShowCustomInput(true);
    onChange({
      businessType: '',
      selectedBusinessTypeId: '',
    });
  };

  const handleSaveCustomOption = () => {
    if (customOption.trim()) {
      onChange({
        businessType: customOption.trim(),
        selectedBusinessTypeId: 'custom',
      });
      setShowCustomInput(false);
    }
  };

  const isOptionSelected = (optionId: string) => {
    return data.selectedBusinessTypeId === optionId;
  };

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.contentContainer}
    >
      <AuthHeader
        title="Tell Us About Your Idea"
        subtitle="What kind of business do you want to start"
      />

      {/* Options Grid - 2 columns as per Figma */}
      <View style={styles.optionsGrid}>
        {businessTypes.map(type => {
          const isSelected = isOptionSelected(type.id);

          return (
          <TouchableOpacity
  key={type.id}
  style={[
    styles.optionCard,
    isSelected && styles.optionCardSelected,
  ]}
  onPress={() => handleSelectOption(type.id, type.label)}
>
  <Text
    style={[
      styles.optionLabel,
      isSelected && styles.optionLabelSelected,
    ]}
    numberOfLines={2}
  >
    {type.label}
  </Text>

  <View style={styles.iconContainer}>
    <Text style={styles.iconText}>
      {isSelected ? '✓' : '+'}
    </Text>
  </View>
</TouchableOpacity>
          );
        })}
      </View>
    </ScrollView>
  );
};

export default Step1_YourIdea;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  contentContainer: {
    paddingBottom: 30,
  },

  optionsGrid: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  gap: wp(2.5),
  marginTop: hp(2),
},

 optionCard: {
  width: '31%',
  backgroundColor: '#F5F5F5',
  borderRadius: wp(4),
  paddingVertical: hp(1.2), // decrease height
  paddingHorizontal: wp(2.5),
  minHeight: hp(5.5),

  flexDirection: 'row',
  alignItems: 'center',

  marginBottom: hp(1),
},

  optionCardSelected: {
    backgroundColor: '#000',
  },

  optionLabel: {
    fontSize: 13,
    color: '#000',
    flex: 1,
  },

  optionLabelSelected: {
    color: '#fff',
  },

  iconContainer: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },

  iconContainerSelected: {
    backgroundColor: '#fff',
  },

  iconText: {
    fontSize: 16,
    color: '#000',
    fontWeight: '600',
  },

  iconTextSelected: {
    color: '#000',
  },
});
