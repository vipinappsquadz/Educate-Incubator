// steps/Step4_WhatAchieve.tsx
import { StyleSheet, View, Text, TextInput } from 'react-native';
import React from 'react';
import { StepProps } from '../../types/business.types';

const Step4_WhatAchieve: React.FC<StepProps> = ({ data, onChange }) => {
  return (
    <View>
      <Text style={styles.title}>What do you want to achieve? 🎯</Text>
      <Text style={styles.subtitle}>Set your short-term and long-term goals</Text>
      
      <Text style={styles.label}>Short-term goals (next 6 months):</Text>
      <TextInput
        style={styles.textArea}
        placeholder="What do you want to achieve in the next 6 months?"
        value={data.shortTermGoals}
        onChangeText={(text) => onChange({ shortTermGoals: text })}
        multiline
        numberOfLines={3}
        placeholderTextColor="#999"
      />
      
      <Text style={styles.label}>Long-term goals (1-3 years):</Text>
      <TextInput
        style={styles.textArea}
        placeholder="Where do you see your business in 3 years?"
        value={data.longTermGoals}
        onChangeText={(text) => onChange({ longTermGoals: text })}
        multiline
        numberOfLines={3}
        placeholderTextColor="#999"
      />
      
      <Text style={styles.label}>Key metrics for success:</Text>
      <TextInput
        style={styles.input}
        placeholder="E.g., number of users, revenue, learning outcomes"
        value={data.successMetrics}
        onChangeText={(text) => onChange({ successMetrics: text })}
        placeholderTextColor="#999"
      />
    </View>
  );
};

export default Step4_WhatAchieve;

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
  textArea: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    minHeight: 80,
    textAlignVertical: 'top',
    marginBottom: 20,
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
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    color: '#555',
  },
});