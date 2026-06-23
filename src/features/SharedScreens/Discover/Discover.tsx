import { StyleSheet, Text, View, FlatList, TouchableOpacity, Image } from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../../app/constants/colors';
import { hp, wp } from '../../../shared/utils/responsive';
import { FONT_FAMILY } from '../../../app/constants/typography';
import DiscoverHeader from './components/ DiscoverHeader';
import { Lightbulb, Users, Target, Sparkles, Rocket, TrendingUp, Zap, Star } from 'lucide-react-native';

// Option Data
const optionData = [
  {
    id: '1',
    title: 'People with Ideas',
    subtitle: 'Start something new',
    icon: Lightbulb,
    iconBg: '#FFF3E0',
    iconColor: '#F59E0B',
  },
  {
    id: '2',
    title: 'People with Skills',
    subtitle: 'Bring your expertise',
    icon: Users,
    iconBg: '#E3F2FD',
    iconColor: '#2196F3',
  },
  {
    id: '3',
    title: 'People with Funding',
    subtitle: 'Invest in the future',
    icon: Target,
    iconBg: '#E8F5E9',
    iconColor: '#4CAF50',
  },
  {
    id: '4',
    title: 'People with Experience',
    subtitle: 'Learn from the best',
    icon: Star,
    iconBg: '#FCE4EC',
    iconColor: '#E91E63',
  },
  {
    id: '5',
    title: 'People with Connections',
    subtitle: 'Expand your network',
    icon: Zap,
    iconBg: '#F3E5F5',
    iconColor: '#9C27B0',
  },
];

const Discover = ({ navigation }: any) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelectedId(selectedId === id ? null : id);
  };

  const renderOptionItem = ({ item }: any) => {
    const isSelected = selectedId === item.id;
    const Icon = item.icon;

    return (
      <TouchableOpacity
        style={[
          styles.optionCard,
          isSelected && styles.optionCardSelected,
        ]}
        onPress={() => handleSelect(item.id)}
        activeOpacity={0.7}
      >
        <View style={[styles.iconContainer, { backgroundColor: item.iconBg }]}>
          <Icon size={wp(5)} color={item.iconColor} />
        </View>
        <View style={styles.optionTextContainer}>
          <Text style={[styles.optionTitle, isSelected && styles.optionTitleSelected]}>
            {item.title}
          </Text>
          <Text style={[styles.optionSubtitle, isSelected && styles.optionSubtitleSelected]}>
            {item.subtitle}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <DiscoverHeader
        title="Browse By Type"
        // navigation={navigation}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        showSearch={true}
      />

      <View style={styles.contentContainer}>        
        <FlatList
          data={optionData}
          renderItem={renderOptionItem}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />
      </View>
    </View>
  );
};

export default Discover;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.homebackground || '#F5F5F5',
  },
  contentContainer: {
    width:wp(100),
    paddingHorizontal: wp(4),
    backgroundColor:Colors.white,
    marginTop:hp(1.5),
    borderRadius:wp(5),
    paddingVertical:hp(1.5)
  },
  sectionTitle: {
    fontSize: wp(4.5),
    fontFamily: FONT_FAMILY.BOLD,
    color: Colors.title,
    marginBottom: hp(2),
  },
  listContent: {
    //paddingBottom: hp(2),
    gap: hp(1.5),
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: wp(3),
    padding: wp(3.5),
    borderWidth: 1,
    borderColor: Colors.tabborder || '#E5E5EA',
  },
  optionCardSelected: {
    borderColor: Colors.brandBlue || '#4A90E2',
    backgroundColor: '#F0F7FF',
  },
  iconContainer: {
    width: wp(10),
    height: wp(10),
    borderRadius: wp(2.5),
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: wp(3),
  },
  optionTextContainer: {
    flex: 1,
  },
  optionTitle: {
    fontSize: wp(4),
    fontFamily: FONT_FAMILY.SEMI_BOLD,
    color: Colors.title,
  },
  optionTitleSelected: {
    color: Colors.brandBlue || '#4A90E2',
  },
  optionSubtitle: {
    fontSize: wp(3.2),
    fontFamily: FONT_FAMILY.REGULAR,
    color: Colors.subtitle,
    marginTop: hp(0.2),
  },
  optionSubtitleSelected: {
    color: Colors.brandBlue || '#4A90E2',
  },
});