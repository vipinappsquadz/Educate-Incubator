// components/StartupSection.js
import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
} from 'react-native';
import { Colors } from '../../../../app/constants/colors';
import { FONT_FAMILY } from '../../../../app/constants/typography';
import { hp,wp } from '../../../../shared/utils/responsive';
import { StartupCardProps, StartupSectionProps } from '../types/Home.types';

const StartupCard: React.FC<StartupCardProps> = ({ item }) => {
  return (
    <View style={styles.startupCard}>
      <Image source={{ uri: item.image }} style={styles.startupImage} />
      <Text style={styles.startupName}>{item.name}</Text>
      <Text style={styles.startupCompany}>{item.company}</Text>
      <Text style={styles.startupTitle}>{item.title}</Text>
      <TouchableOpacity style={styles.startupViewButton}>
        <Text style={styles.startupViewButtonText}>View</Text>
      </TouchableOpacity>
    </View>
  );
};

const StartupSection: React.FC<StartupSectionProps> = ({
  startups,
}) => {
  return (
    <View style={styles.popularStartupSection}>
      <Text style={styles.popularStartupTitle}>Popular Startup</Text>
      <FlatList
        data={startups}
        renderItem={({ item }) => <StartupCard item={item} />}
        keyExtractor={item => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.startupList}
      />
    </View>
  );
};

export default StartupSection;

const styles = StyleSheet.create({
  popularStartupSection: {
    backgroundColor: Colors.white,
    borderRadius: wp(6),
    padding: wp(3.5),
    marginBottom: hp(1.5),
    minHeight: hp(30),
  },
  popularStartupTitle: {
    fontSize: wp(5.2),
    fontFamily: FONT_FAMILY.HELVETICA_LIGHT,
    color: Colors.title,
    marginBottom: hp(1.5),
    paddingVertical: hp(0.5),
  },
  startupList: {
    gap: wp(3),
  },
  startupCard: {
    width: wp(38),
    minHeight: hp(25),
    borderRadius: wp(3),
    paddingVertical: hp(1),
    paddingHorizontal: wp(3),
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 0.5,
    borderColor: Colors.cardborder,
  },
  startupImage: {
    width: wp(12),
    height: wp(12),
    borderRadius: wp(6),
    marginBottom: hp(0.5),
  },
  startupName: {
    fontSize: wp(3.8),
    fontFamily: FONT_FAMILY.HELVETICA_MEDIUM,
    color: Colors.title,
    textAlign: 'center',
  },
  startupCompany: {
    fontSize: wp(3.2),
    fontFamily: FONT_FAMILY.REGULAR,
    color: Colors.subtitle,
    textAlign: 'center',
  },
  startupTitle: {
    fontSize: wp(3),
    fontFamily: FONT_FAMILY.REGULAR,
    color: Colors.title,
    textAlign: 'center',
    marginBottom: hp(0.8),
    marginTop: hp(1.5),
  },
  startupViewButton: {
    backgroundColor: Colors.btnBackground,
    paddingHorizontal: wp(12),
    paddingVertical: hp(1),
    borderRadius: wp(10),
  },
  startupViewButtonText: {
    fontSize: wp(3.2),
    fontFamily: FONT_FAMILY.MEDIUM,
    color: Colors.white,
  },
});