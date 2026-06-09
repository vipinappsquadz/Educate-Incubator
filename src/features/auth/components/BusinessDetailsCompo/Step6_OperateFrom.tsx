// steps/Step6_OperateFrom.tsx
import { StyleSheet, View, Text, TouchableOpacity, TextInput } from 'react-native';
import React from 'react';
import { StepProps } from '../../types/business.types';

const Step6_OperateFrom: React.FC<StepProps> = ({ data, onChange }) => {
  const locations = ['India', 'USA', 'UK', 'Canada', 'Australia', 'Other'];

  return (
    <View>
      <Text style={styles.title}>Where do you operate from? 🌍</Text>
      <Text style={styles.subtitle}>Select your primary location</Text>
      
      <View style={styles.locationGrid}>
        {locations.map((location) => (
          <TouchableOpacity
            key={location}
            style={[styles.locationOption, data.operateFrom === location && styles.selectedLocation]}
            onPress={() => onChange({ operateFrom: location })}
          >
            <Text style={[styles.locationText, data.operateFrom === location && styles.selectedLocationText]}>
              {location}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      
      {data.operateFrom === 'Other' && (
        <TextInput
          style={styles.input}
          placeholder="Please specify your country"
          value={data.customLocation}
          onChangeText={(text) => onChange({ customLocation: text, operateFrom: 'Other' })}
          placeholderTextColor="#999"
        />
      )}
      
      <Text style={styles.label}>City:</Text>
      <TextInput
        style={styles.input}
        placeholder="E.g., Mumbai, New York, London"
        value={data.city}
        onChangeText={(text) => onChange({ city: text })}
        placeholderTextColor="#999"
      />
    </View>
  );
};

export default Step6_OperateFrom;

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
  locationGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 20,
  },
  locationOption: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    marginBottom: 12,
    backgroundColor: '#fff',
  },
  selectedLocation: {
    backgroundColor: '#E8F5E9',
    borderColor: '#4CAF50',
  },
  locationText: {
    fontSize: 16,
  },
  selectedLocationText: {
    color: '#4CAF50',
    fontWeight: '600',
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