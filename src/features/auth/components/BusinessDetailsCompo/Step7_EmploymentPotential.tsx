// steps/Step7_EmploymentPotential.tsx
import { StyleSheet, View, Text, TouchableOpacity, TextInput } from 'react-native';
import React from 'react';
import { StepProps } from '../../types/business.types';

const Step7_EmploymentPotential: React.FC<StepProps> = ({ data, onChange }) => {
  const ranges = ['0-1', '2-5', '6-10', '11-20', '21-50', '50+'];

  return (
    <View>
      <Text style={styles.title}>Employment Potential 💼</Text>
      <Text style={styles.subtitle}>How many jobs could your idea create?</Text>
      
      <Text style={styles.label}>Initial team size (first year):</Text>
      <View style={styles.optionsGrid}>
        {ranges.map((range) => (
          <TouchableOpacity
            key={range}
            style={[styles.option, data.initialTeam === range && styles.selectedOption]}
            onPress={() => onChange({ initialTeam: range })}
          >
            <Text style={[styles.optionText, data.initialTeam === range && styles.selectedOptionText]}>
              {range}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      
      <Text style={styles.label}>Potential jobs in 3 years:</Text>
      <View style={styles.optionsGrid}>
        {ranges.map((range) => (
          <TouchableOpacity
            key={range}
            style={[styles.option, data.futureJobs === range && styles.selectedOption]}
            onPress={() => onChange({ futureJobs: range })}
          >
            <Text style={[styles.optionText, data.futureJobs === range && styles.selectedOptionText]}>
              {range}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      
      <Text style={styles.label}>Required skills/roles:</Text>
      <TextInput
        style={styles.input}
        placeholder="E.g., developers, designers, marketing, sales"
        value={data.requiredSkills}
        onChangeText={(text) => onChange({ requiredSkills: text })}
        multiline
        placeholderTextColor="#999"
      />
    </View>
  );
};

export default Step7_EmploymentPotential;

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
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 12,
    color: '#555',
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 25,
  },
  option: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 20,
    marginBottom: 8,
    backgroundColor: '#fff',
  },
  selectedOption: {
    backgroundColor: '#E8F5E9',
    borderColor: '#4CAF50',
  },
  optionText: {
    fontSize: 14,
  },
  selectedOptionText: {
    color: '#4CAF50',
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    minHeight: 80,
    textAlignVertical: 'top',
    backgroundColor: '#f9f9f9',
  },
});