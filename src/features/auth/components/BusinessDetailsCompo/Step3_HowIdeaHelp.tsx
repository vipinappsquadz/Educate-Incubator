// steps/Step3_HowIdeaHelp.tsx
import { StyleSheet, View, Text, TextInput } from 'react-native';
import React from 'react';
import { StepProps } from '../../types/business.types';

const Step3_HowIdeaHelp: React.FC<StepProps> = ({ data, onChange }) => {
  return (
    <View>
      <Text style={styles.title}>How will your idea help? 💡</Text>
      <Text style={styles.subtitle}>What problem does it solve and for whom?</Text>
      
      <TextInput
        style={styles.textArea}
        placeholder="Describe the impact of your idea on education..."
        value={data.howItHelps}
        onChangeText={(text) => onChange({ howItHelps: text })}
        multiline
        numberOfLines={6}
        placeholderTextColor="#999"
      />
      
      <Text style={styles.label}>Target audience:</Text>
      <TextInput
        style={styles.input}
        placeholder="E.g., school students, college graduates, working professionals"
        value={data.targetAudience}
        onChangeText={(text) => onChange({ targetAudience: text })}
        placeholderTextColor="#999"
      />
    </View>
  );
};

export default Step3_HowIdeaHelp;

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
    minHeight: 120,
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