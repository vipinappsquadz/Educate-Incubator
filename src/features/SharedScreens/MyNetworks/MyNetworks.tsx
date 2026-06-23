// screens/MyNetworks.js
import { StyleSheet, Text, View, FlatList } from 'react-native';
import React from 'react';
import { globalStyles } from '../../../shared/ui/styles/globalStyles';
import MainHeader from '../../../shared/components/AppHeader/MainHeader';
import { Colors } from '../../../app/constants/colors';
import { hp, wp } from '../../../shared/utils/responsive';
import NetworkCard from './components/NetworkCard';

// Sample data
const sampleData = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400',
    badge: 'Looking for Support',
    title: 'Thabo Mokoena',
    subtitle: 'I want to discuss something.',
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400',
    badge: 'Looking for Investor',
    title: 'Thabo Mokoena',
    subtitle: 'Want funding & mentor.',
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=400',
    badge: 'Looking for Support',
    title: 'HealthTech Innovations',
    subtitle: 'Want funding & mentor.',
  },
  {
    id: '4',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400',
    badge: 'Looking for Investor',
    title: 'EdTech Platform',
    subtitle: 'Want funding & mentor.',
  },
];

const MyNetworks = ({ navigation }: any) => {
  const renderItem = ({ item }: any) => <NetworkCard item={item} />;

  return (
    <View style={globalStyles.appcontainer}>
      <MainHeader title="Notifications" />
      <View style={styles.itemcontainer}>
        <FlatList
          data={sampleData}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />
      </View>
    </View>
  );
};

export default MyNetworks;

const styles = StyleSheet.create({
  itemcontainer: {
    flex: 1,
    backgroundColor: Colors.white,
    borderTopRightRadius: wp(5),
    borderTopLeftRadius: wp(5),
    marginTop: hp(1.5),
    paddingHorizontal: wp(3),
    paddingTop: hp(2),
  },
  listContent: {
    paddingBottom: hp(2),
  },
});
