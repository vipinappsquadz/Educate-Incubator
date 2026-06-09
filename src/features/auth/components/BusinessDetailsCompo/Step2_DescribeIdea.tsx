// steps/Step2_DescribeIdea.tsx
import { StyleSheet, View, Text, TextInput } from 'react-native';
import React from 'react';
import { StepProps } from '../../types/business.types';

const Step2_DescribeIdea: React.FC<StepProps> = ({ data, onChange }) => {
  return (
    <View>
      <Text style={styles.title}>Describe your idea in detail 📝</Text>
      <Text style={styles.subtitle}>Help us understand your vision better</Text>
      
      <TextInput
        style={styles.textArea}
        placeholder="Provide a detailed description of your idea, how it works, and what problem it solves..."
        value={data.ideaDescription}
        onChangeText={(text) => onChange({ ideaDescription: text })}
        multiline
        numberOfLines={8}
        placeholderTextColor="#999"
      />
      
      <Text style={styles.label}>Key features (comma separated):</Text>
      <TextInput
        style={styles.input}
        placeholder="E.g., personalized learning, AI tutor, progress tracking"
        value={data.keyFeatures}
        onChangeText={(text) => onChange({ keyFeatures: text })}
        placeholderTextColor="#999"
      />
    </View>
  );
};

export default Step2_DescribeIdea;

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
    minHeight: 150,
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