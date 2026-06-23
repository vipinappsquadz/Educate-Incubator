// components/PostCard.js
import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
} from 'react-native';
import { Colors } from '../../../../app/constants/colors';
import { FONT_FAMILY } from '../../../../app/constants/typography';
import { hp,wp } from '../../../../shared/utils/responsive';
import { Heart, MessageCircle, Repeat, Share2 } from 'lucide-react-native';
import { PostCardProps } from '../types/Home.types';

const PostCard: React.FC<PostCardProps> = ({
  item,
  showConnectButton = true,
}) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(item.likes || 0);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikesCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  return (
    <View style={styles.postCard}>
      {/* User Info */}
      <View style={styles.userInfoRow}>
        <View style={styles.innercard}>
          <Image source={{ uri: item.user.avatar }} style={styles.userAvatar} />
          <View style={styles.userDetails}>
            <Text style={styles.userName}>{item.user.name}</Text>
            <View style={styles.locationTimeRow}>
              <Text style={styles.locationText}>{item.user.location}</Text>
              <Text style={styles.timeText}>• {item.user.time}</Text>
            </View>
          </View>
        </View>

        {showConnectButton && (
          <TouchableOpacity style={styles.connectButton}>
            <Text style={styles.connectButtonText}>Connect</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Description */}
      <Text style={styles.descriptionText}>{item.description}</Text>

      {/* Badges */}
      <View style={styles.badgesContainer}>
        {item?.badges?.map((badge, index) => (
          <View key={index} style={styles.badge}>
            <Text style={styles.badgeText}># {badge}</Text>
          </View>
        ))}
      </View>

      {/* Post Image */}
      <Image source={{ uri: item.image }} style={styles.postImage} />

      {/* Actions */}
      <View style={styles.actionsContainer}>
        <View style={styles.leftActions}>
          <TouchableOpacity style={styles.actionButton} onPress={handleLike}>
            <Heart size={20} color={isLiked ? '#FF3B30' : '#666'} fill={isLiked ? '#FF3B30' : 'transparent'} />
            <Text style={styles.actionCount}>{likesCount}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <MessageCircle size={20} color="#666" />
            <Text style={styles.actionCount}>{item.comments}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Repeat size={20} color="#666" />
            <Text style={styles.actionCount}>{item.reposts}</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.shareButton}>
          <Share2 size={20} color="#666" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default PostCard;

const styles = StyleSheet.create({
  postCard: {
    backgroundColor: Colors.white,
    borderRadius: wp(6),
    padding: wp(3.5),
    marginBottom: hp(1.5),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  userInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp(1),
  },
  innercard: {
    flexDirection: 'row',
    width: wp(55),
    backgroundColor: Colors.homebackground,
    borderRadius: wp(20),
    padding: wp(1),
  },
  userAvatar: {
    width: wp(9),
    height: wp(9),
    borderRadius: wp(5),
    marginRight: wp(2.5),
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: wp(3.5),
    fontFamily: FONT_FAMILY.SEMI_BOLD,
    color: Colors.title,
    marginBottom: hp(0.2),
  },
  locationTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    fontSize: wp(2.8),
    fontFamily: FONT_FAMILY.REGULAR,
    color: Colors.subtitle,
  },
  timeText: {
    fontSize: wp(2.8),
    fontFamily: FONT_FAMILY.REGULAR,
    color: Colors.subtitle,
    marginLeft: wp(1),
  },
  connectButton: {
    backgroundColor: Colors.orange,
    paddingHorizontal: wp(7),
    paddingVertical: hp(1),
    marginLeft: wp(2),
    borderRadius: wp(20),
  },
  connectButtonText: {
    fontSize: wp(3.5),
    fontFamily: FONT_FAMILY.MEDIUM,
    color: Colors.title,
  },
  descriptionText: {
    fontSize: wp(4.5),
    fontFamily: FONT_FAMILY.HELVETICA_LIGHT,
    color: Colors.title,
    lineHeight: hp(2.8),
    marginBottom: hp(1),
  },
  badgesContainer: {
    flexDirection: 'row',
    gap: wp(2),
    marginBottom: hp(1.2),
    marginTop: hp(1),
  },
  badge: {
    paddingHorizontal: wp(2.5),
    paddingVertical: hp(0.5),
    borderRadius: wp(5.5),
    borderWidth: 1,
    borderColor: Colors.tabborder,
  },
  badgeText: {
    fontSize: wp(3.5),
    fontFamily: FONT_FAMILY.MEDIUM,
    color: Colors.title,
  },
  postImage: {
    width: '100%',
    height: hp(45),
    borderRadius: wp(3),
    marginBottom: hp(1.5),
  },
  actionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: hp(1),
    borderTopWidth: 0.5,
    borderTopColor: Colors.tabborder,
  },
  leftActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(4),
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(1),
    marginTop: hp(0.5),
  },
  actionCount: {
    fontSize: wp(3.2),
    fontFamily: FONT_FAMILY.REGULAR,
    color: Colors.subtitle2,
  },
  shareButton: {
    padding: wp(0.5),
    marginTop: hp(0.5),
  },
});