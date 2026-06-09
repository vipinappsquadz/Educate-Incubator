// steps/Step5_ShowWork.tsx
import { StyleSheet, View, Text, TouchableOpacity, TextInput } from 'react-native';
import React from 'react';
import { StepProps } from '../../types/business.types';

const Step5_ShowWork: React.FC<StepProps> = ({ data, onChange }) => {
  const options = [
    'Working prototype',
    'MVP ready',
    'Market research done',
    'Initial users acquired',
    'Just an idea',
    'Already generating revenue'
  ];

  return (
    <View>
      <Text style={styles.title}>Show your progress 🏗️</Text>
      <Text style={styles.subtitle}>What stage is your project at?</Text>
      
      {options.map((option) => (
        <TouchableOpacity
          key={option}
          style={[styles.option, data.projectStage === option && styles.selectedOption]}
          onPress={() => onChange({ projectStage: option })}
        >
          <Text style={[styles.optionText, data.projectStage === option && styles.selectedOptionText]}>
            {option}
          </Text>
        </TouchableOpacity>
      ))}
      
      <Text style={styles.label}>Portfolio/Work link (optional):</Text>
      <TextInput
        style={styles.input}
        placeholder="https://..."
        value={data.portfolioLink}
        onChangeText={(text) => onChange({ portfolioLink: text })}
        placeholderTextColor="#999"
      />
    </View>
  );
};

export default Step5_ShowWork;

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
  option: {
    padding: 16,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    marginBottom: 12,
    backgroundColor: '#fff',
  },
  selectedOption: {
    backgroundColor: '#E8F5E9',
    borderColor: '#4CAF50',
  },
  optionText: {
    fontSize: 16,
  },
  selectedOptionText: {
    color: '#4CAF50',
    fontWeight: '600',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    marginTop: 20,
    color: '#555',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
});