import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../../../app/constants/colors';
import { hp, wp } from '../../utils/responsive';
import { FONT_FAMILY } from '../../../app/constants/typography';
import { ArrowLeft } from 'lucide-react-native';

type MainHeaderProps = {
  title: string;
  navigation?: any;
};

const MainHeader: React.FC<MainHeaderProps> = ({
  title,
  navigation,
}) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.header,
        {
          paddingTop: insets.top,
        },
      ]}
    >
      {navigation && (
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <ArrowLeft size={24} color={Colors.title} />
        </TouchableOpacity>
      )}

      <Text style={styles.text}>{title}</Text>
    </View>
  );
};

export default MainHeader;

const styles = StyleSheet.create({
  header: {
    height: hp(12),
    width: wp(100),
    backgroundColor: Colors.white,
    borderBottomLeftRadius: wp(5),
    borderBottomRightRadius: wp(5),
    justifyContent: 'center',
    alignItems: 'center',
  },

  text: {
    color: Colors.title,
    fontSize: wp(4.5),
    fontFamily: FONT_FAMILY.BOLD,
  },

  backButton: {
    position: 'absolute',
    left: wp(5),
    bottom: hp(2.5),
  },
});