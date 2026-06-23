import {
  StyleSheet,
  Text,
  View,
  Modal,
  TouchableOpacity,
  Image,
  ScrollView,
  Pressable,
  Dimensions,
} from 'react-native';
import React from 'react';
import { BlurView } from '@react-native-community/blur';
import { Colors } from '../../../../../app/constants/colors';
import { hp, wp } from '../../../../../shared/utils/responsive';
import { FONT_FAMILY } from '../../../../../app/constants/typography';
import AppButton from '../../../../../shared/ui/Button/AppButton';
import { Verified } from '../../../../../assets/icons';

interface NetworkDetailModalProps {
  visible: boolean;
  onClose: () => void;
  item: {
    id: string;
    image: string;
    badge: string;
    title: string;
    subtitle: string;
    description?: string;
    location?: string;
    industry?: string;
    teamSize?: string;
    founded?: string;
    email?: string;
    phone?: string;
    website?: string;
    category?: string;
    purpose?: string;
    introduction?: string;
  } | null;
}

const { height } = Dimensions.get('window');

const NetworkDetailModal: React.FC<NetworkDetailModalProps> = ({
  visible,
  onClose,
  item,
}) => {
  if (!item) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <BlurView
          pointerEvents="none"
          style={StyleSheet.absoluteFill}
          blurType="light"
          blurAmount={10}
          reducedTransparencyFallbackColor="rgba(255, 255, 255, 0.75)"
        />

        <Pressable style={styles.overlayBackdrop} onPress={onClose} />

        <View style={styles.modalContainer}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            {/* Background Image */}
            <View style={styles.imageContainer}>
              <Image source={{ uri: item.image }} style={styles.headerImage} />
            </View>

            {/* Circular Profile Image - Overlapping */}
            <View style={styles.profileImageContainer}>
              <Image source={{ uri: item.image }} style={styles.profileImage} />
            </View>

            {/* Content */}
            <View style={styles.contentContainer}>
              <View style={styles.titleContainer}>
                <Text style={styles.titleText}>{item.title}</Text>
                <Verified
                  width={wp(7)}
                  height={wp(7)}
                  style={styles.verifiedIcon}
                />
              </View>

              {/* Category */}
              <Text style={styles.categoryText}>
                {item.category || 'Investor'}
              </Text>

              {/* View Profile Button */}
              <TouchableOpacity style={styles.viewProfileButton}>
                <Text style={styles.viewProfileText}>View Full Profile</Text>
              </TouchableOpacity>

              {/* Purpose of Connection Card */}
              <View style={styles.purposeCard}>
                <Text style={styles.cardTitle}>Purpose of Connection</Text>
                <Text style={styles.cardSubtitle}>
                  {item.purpose ||
                    item.subtitle ||
                    'Looking for meaningful connections to collaborate and grow together.'}
                </Text>
              </View>

              {/* Introduction Card */}
              <View style={styles.introductionCard}>
                <Text style={styles.cardTitle}>Introduction</Text>
                <Text style={styles.cardSubtitle} numberOfLines={5}>
                  {item.introduction ||
                    item.description ||
                    'I am a passionate individual dedicated to making a positive impact in the community through innovation and collaboration. Looking forward to connecting with like-minded people.'}
                </Text>
              </View>

              {/* Separator */}
              <View style={styles.separator} />

              {/* Action Buttons */}
              <View style={styles.buttonContainer}>
                <AppButton
                  title="Accept Connection"
                  onPress={() => console.log('Accept pressed')}
                  style={styles.acceptButton}
                />
                <TouchableOpacity
                  style={styles.declineButton}
                  onPress={() => console.log('Decline pressed')}
                >
                  <Text style={styles.declineButtonText}>Decline</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

export default NetworkDetailModal;

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  overlayBackdrop: {
    flex: 1,
  },
  modalContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: height * 0.85,
    backgroundColor: Colors.white,
    borderTopLeftRadius: wp(6),
    borderTopRightRadius: wp(6),
    overflow: 'hidden',
  },
  scrollContent: {
    paddingBottom: hp(2),
  },
  imageContainer: {
    width: '100%',
    height: hp(14),
    position: 'relative',
  },
  headerImage: {
    width: '100%',
    height: '100%',
  },

  profileImageContainer: {
    position: 'absolute',
    top: hp(1.5),
    alignSelf: 'center',
    width: wp(30),
    height: wp(30),
    borderRadius: wp(15),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  profileImage: {
    width: '100%',
    height: '100%',
    borderRadius: wp(15),
  },
  contentContainer: {
    paddingHorizontal: wp(4),
    paddingTop: hp(2.5),
  },
  titleText: {
    fontSize: wp(5.8),
    fontFamily: FONT_FAMILY.BOLD,
    color: Colors.title,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  categoryText: {
    fontSize: wp(3.5),
    fontFamily: FONT_FAMILY.REGULAR,
    color: Colors.subtitle,
    textAlign: 'center',
    marginTop: hp(1.2),
  },
  viewProfileButton: {
    paddingVertical: hp(1.5),
    borderRadius: wp(10),
    borderWidth: 1,
    borderColor: Colors.tabborder,
    marginTop: hp(2),
    marginBottom: hp(2),
    width: wp(90),
    justifyContent: 'center',
    alignItems: 'center',
  },
  viewProfileText: {
    fontSize: wp(3.2),
    fontFamily: FONT_FAMILY.MEDIUM,
    color: Colors.title,
  },
  purposeCard: {
    backgroundColor: Colors.white,
    borderRadius: wp(3),
    padding: wp(4),
    marginBottom: hp(1.5),
    borderWidth: 1,
    borderColor: Colors.tabborder,
    marginTop: hp(0.2),
  },
  introductionCard: {
    backgroundColor: Colors.white,
    borderRadius: wp(3),
    padding: wp(4),
    marginBottom: hp(1.5),
    borderWidth: 1,
    borderColor: Colors.tabborder,
    marginTop: hp(0.5),
  },
  cardTitle: {
    fontSize: wp(4),
    fontFamily: FONT_FAMILY.SEMI_BOLD,
    color: Colors.title,
    marginBottom: hp(0.5),
  },
  cardSubtitle: {
    fontSize: wp(3.2),
    fontFamily: FONT_FAMILY.REGULAR,
    color: Colors.subtitle,
    lineHeight: hp(2.5),
  },
  separator: {
    height: 1,
    backgroundColor: Colors.tabborder,
    marginVertical: hp(1.5),
    marginTop: hp(5),
  },
  buttonContainer: {
    marginBottom: hp(2),
  },
  acceptButton: {
    flex: 1,
  },
  declineButton: {
    flex: 1,
    backgroundColor: Colors.arrowBack,
    borderRadius: wp(10),
    paddingVertical: hp(1.5),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.tabborder,
    marginTop: -hp(1),
  },
  declineButtonText: {
    fontSize: wp(4),
    fontFamily: FONT_FAMILY.MEDIUM,
    color: Colors.subtitle,
  },
  titleContainer: {
  flexDirection: 'row',
  justifyContent: 'center',
  alignItems: 'center',
},

verifiedIcon: {
  marginLeft: wp(1.5),
},
});
