// components/NetworkCard.js
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
} from 'react-native';
import React, { useState } from 'react';
import { Colors } from '../../../../app/constants/colors';
import { hp,wp } from '../../../../shared/utils/responsive';
import { FONT_FAMILY } from '../../../../app/constants/typography';
import NetworkDetailModal from './modal/NetworkDetailModal';
import { NetworkCardProps } from '../types/Network.types';

const NetworkCard: React.FC<NetworkCardProps> = ({ item }) => {
  const [modalVisible, setModalVisible] = useState(false);

  const handleViewRequest = () => {
    setModalVisible(true);
  };

  return (
    <>
      <TouchableOpacity 
        style={styles.card} 
        activeOpacity={0.8}
        onPress={handleViewRequest}
      >
        <Image source={{ uri: item.image }} style={styles.cardImage} />

        <View style={styles.cardContent}>
          <View style={styles.badgeContainer}>
            <Text style={styles.badgeText}>{item.badge}</Text>
          </View>

          <Text style={styles.titleText} numberOfLines={1}>
            {item.title}
          </Text>

          <Text style={styles.subtitleText} numberOfLines={2}>
            {item.subtitle}
          </Text>

          <TouchableOpacity style={styles.viewButton} onPress={handleViewRequest}>
            <Text style={styles.viewButtonText}>View Request</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>

      <NetworkDetailModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        item={item}
      />
    </>
  );
};

export default NetworkCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: wp(3),
    marginBottom: hp(2),
    borderWidth: 1,
    borderColor: Colors.tabborder || '#E5E5EA',
    overflow: 'hidden',
    height: hp(16),
  },
  cardImage: {
    width: '38%',
    height: '100%',
    resizeMode: 'cover',
  },
  cardContent: {
    flex: 1,
    paddingHorizontal: wp(3),
    paddingVertical: hp(1.5),
    justifyContent: 'space-between',
  },
  badgeContainer: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.orange || '#F59E0B',
    paddingHorizontal: wp(2.5),
    paddingVertical: hp(0.3),
    borderRadius: wp(5),
  },
  badgeText: {
    fontSize: wp(2.5),
    fontFamily: FONT_FAMILY.MEDIUM,
    color: Colors.title,
  },
  titleText: {
    fontSize: wp(3.5),
    fontFamily: FONT_FAMILY.MEDIUM,
    color: Colors.title,
    marginTop: hp(0.8),
  },
  subtitleText: {
    fontSize: wp(3.8),
    fontFamily: FONT_FAMILY.REGULAR,
    color: Colors.subtitle2,
    lineHeight: hp(2.2),
    flex: 1,
    marginTop: hp(0.5),
  },
  viewButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#FEF2DD',
    paddingHorizontal: wp(5),
    paddingVertical: hp(1),
    borderRadius: wp(5),
  },
  viewButtonText: {
    fontSize: wp(3.2),
    fontFamily: FONT_FAMILY.MEDIUM,
    color: '#D17E25',
  },
});