import {
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
  Text,
  Platform,
} from 'react-native';
import React from 'react';
import { hp, wp } from '../../../../shared/utils/responsive';
import { Colors } from '../../../../app/constants/colors';
import { AppImages } from '../../../../assets/images';
import { Bell } from 'lucide-react-native';
import { HomeLogo, NotiBell } from '../../../../assets/icons';

type HomeHeaderProps = {
  onProfilePress?: () => void;
  onNotificationPress?: () => void;
  notificationCount?: number;
};

const HomeHeader: React.FC<HomeHeaderProps> = ({
  onProfilePress,
  onNotificationPress,
  notificationCount = 0,
}) => {
  return (
    <View style={styles.container}>
      {/* Profile Image */}
      <TouchableOpacity
        style={styles.profileTouchable}
        activeOpacity={0.8}
        onPress={onProfilePress}
      >
        <Image source={AppImages.Profile} style={styles.profileImage} />
      </TouchableOpacity>

      {/* Logo - Centered */}
      <View style={styles.logoContainer}>
        <HomeLogo height={hp(8.5)} width={wp(35)} />
      </View>

      {/* Notification Bell */}
      <TouchableOpacity
        style={styles.notificationContainer}
        activeOpacity={0.8}
        onPress={onNotificationPress}
      >
        <NotiBell height={wp(5.5)} width={wp(5.5)} />
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{notificationCount}</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default HomeHeader;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  profileTouchable: {
    padding: wp(0.5),
  },

  profileImage: {
    width: wp(12),
    height: wp(12),
    borderRadius: wp(6),
  },

  logoContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  logo: {
    width: wp(50),
    height: hp(8),
  },

  notificationContainer: {
    width: wp(12),
    height: wp(12),
    borderRadius: wp(6),
    borderWidth: 1,
    borderColor: Colors.borderColor,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },

  badge: {
    position: 'absolute',
    top: -wp(1),
    right: -wp(1),
    minWidth: wp(4.5),
    height: wp(4.5),
    borderRadius: wp(2.25),
    backgroundColor: Colors.danger,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: wp(0.5),
  },

  badgeText: {
    color: Colors.white,
    fontSize: wp(2.5),
    fontWeight: '700',
    fontFamily: 'System',
    includeFontPadding: false,
    textAlign: 'center',
  },
});
