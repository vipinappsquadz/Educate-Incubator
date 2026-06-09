// steps/Step8_AnyExp.tsx
import { StyleSheet, View, Text, TouchableOpacity, TextInput } from 'react-native';
import React from 'react';
import { StepProps } from '../../types/business.types';

const Step8_AnyExp: React.FC<StepProps> = ({ data, onChange }) => {
  return (
    <View>
      <Text style={styles.title}>Previous Experience 📚</Text>
      <Text style={styles.subtitle}>Do you have relevant experience?</Text>
      
      <View style={styles.yesNoContainer}>
        <TouchableOpacity
          style={[styles.yesNoButton, data.hasExperience === true && styles.selectedYesNo]}
          onPress={() => onChange({ hasExperience: true })}
        >
          <Text style={[styles.yesNoText, data.hasExperience === true && styles.selectedYesNoText]}>Yes</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.yesNoButton, data.hasExperience === false && styles.selectedYesNo]}
          onPress={() => onChange({ hasExperience: false })}
        >
          <Text style={[styles.yesNoText, data.hasExperience === false && styles.selectedYesNoText]}>No</Text>
        </TouchableOpacity>
      </View>
      
      {data.hasExperience === true && (
        <>
          <Text style={styles.label}>Describe your experience:</Text>
          <TextInput
            style={styles.textArea}
            placeholder="Tell us about your relevant work, education, or projects..."
            value={data.experienceDetails}
            onChangeText={(text) => onChange({ experienceDetails: text })}
            multiline
            numberOfLines={4}
            placeholderTextColor="#999"
          />
          
          <Text style={styles.label}>Years of experience:</Text>
          <TextInput
            style={styles.input}
            placeholder="E.g., 2-3 years"
            value={data.yearsOfExp}
            onChangeText={(text) => onChange({ yearsOfExp: text })}
            placeholderTextColor="#999"
          />
        </>
      )}
      
      <Text style={styles.label}>Team members' experience (if any):</Text>
      <TextInput
        style={styles.textArea}
        placeholder="Briefly describe your team's background"
        value={data.teamExperience}
        onChangeText={(text) => onChange({ teamExperience: text })}
        multiline
        numberOfLines={3}
        placeholderTextColor="#999"
      />
    </View>
  );
};

export default Step8_AnyExp;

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
  yesNoContainer: {
    flexDirection: 'row',
    gap: 15,
    marginBottom: 25,
  },
  yesNoButton: {
    flex: 1,
    padding: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  selectedYesNo: {
    backgroundColor: '#E8F5E9',
    borderColor: '#4CAF50',
  },
  yesNoText: {
    fontSize: 16,
  },
  selectedYesNoText: {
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