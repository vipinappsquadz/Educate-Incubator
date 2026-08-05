import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../../../../app/constants/colors';
import { hp, wp } from '../../../../shared/utils/responsive';
import { FONT_FAMILY } from '../../../../app/constants/typography';
import { ArrowLeft, Search } from 'lucide-react-native';



type DiscoverHeaderProps = {
  title: string;
  navigation?: any;
  searchQuery?: string;
  onSearchChange?: (text: string) => void;
  showSearch?: boolean;
};

const DiscoverHeader: React.FC<DiscoverHeaderProps> = ({
  title,
  navigation,
  searchQuery = '',
  onSearchChange,
  showSearch = true,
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
      {/* Back Button */}
      {navigation && (
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <ArrowLeft size={24} color={Colors.title} />
        </TouchableOpacity>
      )}

      {/* Title */}
      <Text style={styles.titleText}>{title}</Text>

      {/* Search Bar */}
      {showSearch && (
        <View style={styles.searchContainer}>
          <Search
            size={wp(4.5)}
            color={Colors.subtitle}
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search startups,mentors,sectors..."
            placeholderTextColor={Colors.subtitle2}
            value={searchQuery}
            onChangeText={onSearchChange}
            returnKeyType="search"
          />
        </View>
      )}
    </View>
  );
};

export default DiscoverHeader;

const styles = StyleSheet.create({
  header: {
    backgroundColor: Colors.white,
    borderBottomLeftRadius: wp(5),
    borderBottomRightRadius: wp(5),
    paddingBottom: hp(1),
    paddingHorizontal: wp(5),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  backButton: {
    marginBottom: hp(0.5),
  },
  titleText: {
    color: Colors.title,
    fontSize: wp(4.5),
    fontFamily: FONT_FAMILY.BOLD,
    marginBottom: hp(1.5),
    textAlign: 'center',
    marginTop: hp(1),
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: wp(10),
    paddingHorizontal: wp(3),
    height: hp(5),
    borderWidth: 1,
    borderColor: Colors.tabborder || '#E5E5EA',
    marginTop: hp(1),
  },
  searchIcon: {
    marginRight: wp(2),
  },
  searchInput: {
    flex: 1,
    fontSize: wp(3.5),
    fontFamily: FONT_FAMILY.REGULAR,
    color: Colors.subtitle2,
    paddingVertical: 0,
  },
});
