// components/HomeTabs.js
import React from 'react';
import {
  StyleSheet,
  View,
  TouchableOpacity,
  Text,
} from 'react-native';
import { Colors } from '../../../../app/constants/colors';
import { FONT_FAMILY } from '../../../../app/constants/typography';
import { hp,wp } from '../../../../shared/utils/responsive';

type HomeTabsProps = {
  tabs: string[];
  activeTab: number;
  onTabPress: (index: number) => void;
};

const HomeTabs: React.FC<HomeTabsProps> = ({
  tabs,
  activeTab,
  onTabPress,
}) => {
  return (
    <View style={styles.tabsContainer}>
      {tabs.map((tab, index) => (
        <TouchableOpacity
          key={index}
          style={styles.tab}
          onPress={() => onTabPress(index)}
          activeOpacity={0.7}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === index && styles.activeTabText,
            ]}
          >
            {tab}
          </Text>
          {activeTab === index && <View style={styles.activeIndicator} />}
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default HomeTabs;

const styles = StyleSheet.create({
  tabsContainer: {
    flexDirection: 'row',
    paddingTop: hp(1),
    borderBottomWidth: 1,
    borderBottomColor: Colors.tabborder,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: hp(1.5),
    position: 'relative',
  },
  tabText: {
    fontSize: wp(3.5),
    fontFamily: FONT_FAMILY.MEDIUM,
    color: Colors.subtitle2,
  },
  activeTabText: {
    color: Colors.tabtitle,
    fontFamily: FONT_FAMILY.REGULAR,
  },
  activeIndicator: {
    position: 'absolute',
    bottom: 0,
    width: wp(30),
    height: hp(0.1),
    backgroundColor: Colors.tabtitle,
    borderRadius: wp(0.5),
  },
});