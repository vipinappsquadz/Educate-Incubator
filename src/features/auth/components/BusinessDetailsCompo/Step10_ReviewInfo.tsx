// steps/Step10_ReviewInfo.tsx
import { StyleSheet, View, Text, ScrollView } from 'react-native';
import React from 'react';
import { StepProps } from '../../types/business.types';

const Step10_ReviewInfo: React.FC<StepProps> = ({ data }) => {
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Review Your Information 📋</Text>
      <Text style={styles.subtitle}>Please verify all details before submitting</Text>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>1. Your Idea</Text>
        <Text style={styles.label}>Business Idea:</Text>
        <Text style={styles.value}>{data.yourIdea || 'Not provided'}</Text>
        
        <Text style={styles.label}>Detailed Description:</Text>
        <Text style={styles.value}>{data.ideaDescription || 'Not provided'}</Text>
        
        <Text style={styles.label}>Key Features:</Text>
        <Text style={styles.value}>{data.keyFeatures || 'Not provided'}</Text>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>2. Impact & Goals</Text>
        <Text style={styles.label}>How it helps:</Text>
        <Text style={styles.value}>{data.howItHelps || 'Not provided'}</Text>
        
        <Text style={styles.label}>Target Audience:</Text>
        <Text style={styles.value}>{data.targetAudience || 'Not provided'}</Text>
        
        <Text style={styles.label}>Short-term Goals:</Text>
        <Text style={styles.value}>{data.shortTermGoals || 'Not provided'}</Text>
        
        <Text style={styles.label}>Long-term Goals:</Text>
        <Text style={styles.value}>{data.longTermGoals || 'Not provided'}</Text>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>3. Progress & Location</Text>
        <Text style={styles.label}>Project Stage:</Text>
        <Text style={styles.value}>{data.projectStage || 'Not provided'}</Text>
        
        <Text style={styles.label}>Location:</Text>
        <Text style={styles.value}>
          {data.operateFrom === 'Other' ? data.customLocation : data.operateFrom || 'Not provided'}
          {data.city ? `, ${data.city}` : ''}
        </Text>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>4. Employment & Experience</Text>
        <Text style={styles.label}>Initial Team Size:</Text>
        <Text style={styles.value}>{data.initialTeam || 'Not provided'}</Text>
        
        <Text style={styles.label}>Future Jobs (3 years):</Text>
        <Text style={styles.value}>{data.futureJobs || 'Not provided'}</Text>
        
        <Text style={styles.label}>Has Experience:</Text>
        <Text style={styles.value}>{data.hasExperience ? 'Yes' : 'No'}</Text>
        
        {data.hasExperience && (
          <>
            <Text style={styles.label}>Experience Details:</Text>
            <Text style={styles.value}>{data.experienceDetails || 'Not provided'}</Text>
          </>
        )}
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>5. Support Needed</Text>
        <Text style={styles.label}>Support Types:</Text>
        <Text style={styles.value}>
          {(data.supportNeeded || []).length > 0 
            ? (data.supportNeeded || []).join(', ') 
            : 'Not specified'}
        </Text>
        
        <Text style={styles.label}>Investment Required:</Text>
        <Text style={styles.value}>{data.investmentRequired || 'Not specified'}</Text>
      </View>
    </ScrollView>
  );
};

export default Step10_ReviewInfo;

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
  section: {
    marginBottom: 25,
    padding: 15,
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#4CAF50',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 10,
    marginBottom: 5,
    color: '#666',
  },
  value: {
    fontSize: 15,
    color: '#333',
    marginBottom: 10,
    lineHeight: 20,
  },
});