// steps/Step9_Support.tsx
import { StyleSheet, View, Text, TouchableOpacity, TextInput } from 'react-native';
import React from 'react';
import { StepProps } from '../../types/business.types';

const Step9_Support: React.FC<StepProps> = ({ data, onChange }) => {
  const supportTypes = [
    'Mentorship',
    'Funding',
    'Networking',
    'Workspace',
    'Technical support',
    'Marketing help',
    'Legal assistance'
  ];

  return (
    <View>
      <Text style={styles.title}>What support do you need? 🤝</Text>
      <Text style={styles.subtitle}>Select the types of support that would help you most</Text>
      
      <View style={styles.supportGrid}>
        {supportTypes.map((type) => (
          <TouchableOpacity
            key={type}
            style={[styles.supportOption, (data.supportNeeded || []).includes(type) && styles.selectedSupport]}
            onPress={() => {
              const current = data.supportNeeded || [];
              const updated = current.includes(type)
                ? current.filter(t => t !== type)
                : [...current, type];
              onChange({ supportNeeded: updated });
            }}
          >
            <Text style={[styles.supportText, (data.supportNeeded || []).includes(type) && styles.selectedSupportText]}>
              {type}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      
      <Text style={styles.label}>Additional support details:</Text>
      <TextInput
        style={styles.textArea}
        placeholder="Please specify any other support you need or provide more details..."
        value={data.supportDetails}
        onChangeText={(text) => onChange({ supportDetails: text })}
        multiline
        numberOfLines={4}
        placeholderTextColor="#999"
      />
      
      <Text style={styles.label}>Investment required (if any):</Text>
      <TextInput
        style={styles.input}
        placeholder="E.g., $50,000"
        value={data.investmentRequired}
        onChangeText={(text) => onChange({ investmentRequired: text })}
        keyboardType="numeric"
        placeholderTextColor="#999"
      />
    </View>
  );
};

export default Step9_Support;

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
  },
  supportGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 25,
  },
  supportOption: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 20,
    backgroundColor: '#fff',
  },
  selectedSupport: {
    backgroundColor: '#E8F5E9',
    borderColor: '#4CAF50',
  },
  supportText: {
    fontSize: 14,
  },
  selectedSupportText: {
    color: '#4CAF50',
    fontWeight: '600',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    marginTop: 15,
    color: '#555',
  },
  textArea: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    minHeight: 100,
    textAlignVertical: 'top',
    marginBottom: 15,
    backgroundColor: '#f9f9f9',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    marginBottom: 15,
    backgroundColor: '#f9f9f9',
  },
});