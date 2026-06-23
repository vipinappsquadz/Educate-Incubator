// components/FloatingActionButton.js
import React from 'react';
import {
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Plus } from 'lucide-react-native';
import { Colors } from '../../../../app/constants/colors';
import { hp,wp } from '../../../../shared/utils/responsive';

const FloatingActionButton = ({ onPress }:any) => {
  return (
    <TouchableOpacity 
      style={styles.floatingButton} 
      activeOpacity={0.8}
      onPress={onPress}
    >
      <Plus size={wp(6)} color="#FFFFFF" strokeWidth={3} />
    </TouchableOpacity>
  );
};

export default FloatingActionButton;

const styles = StyleSheet.create({
  floatingButton: {
    position: 'absolute',
    bottom: hp(11),
    right: wp(2),
    width: wp(15),
    height: wp(15),
    borderRadius: wp(8),
    backgroundColor: Colors.btnBackground || '#007AFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
});