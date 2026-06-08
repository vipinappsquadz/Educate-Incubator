import React, { useState, useRef, useCallback } from 'react';
import { View, FlatList, Animated, StyleSheet, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { wp } from '../../../shared/utils/responsive';
import { Colors } from '../../../app/constants/colors';
import { OnboardingItem, NavigationProps } from '../types/onboarding.types';
import { OnboardingSlide } from '../components/onboardcomponents/OnboardingSlide';
import { Pagination } from '../components/onboardcomponents/Pagination';
import { NavigationButtons } from '../components/onboardcomponents/NavigationButtons';
import { Onboard1, Onboard2, Onboard3 } from '../../../assets/icons/';
import { ROUTES } from '../../../app/navigation/routes';

const { width, height } = Dimensions.get('window');

const onboardingData: OnboardingItem[] = [
  {
    id: '1',
    image: require('../../../assets/images/onboardImage/first.png'),
    icon: Onboard1,
    title: 'show your business \nto the world',
    description:
      'Tell people about what you do. Share your \nbusiness with everyone.',
  },
  {
    id: '2',
    image: require('../../../assets/images/onboardImage/second.png'),
    icon: Onboard2,
    title: 'find people \nto help you grow',
    description:
      'Meet teachers, money helpers, and others who \ncan grow your business',
  },
  {
    id: '3',
    image: require('../../../assets/images/onboardImage/third.png'),
    icon: Onboard3,
    title: 'Grow your business \ntogether',
    description: 'Build something bigger with the right people next \nto you.',
  },
];

const OnboardingScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const scrollX = useRef(new Animated.Value(0)).current;
  const insets = useSafeAreaInsets();

  const handleNext = useCallback(() => {
    if (currentIndex < onboardingData.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      flatListRef.current?.scrollToIndex({
        index: nextIndex,
        animated: true,
      });
    } else {
      navigation.navigate(ROUTES.LOGIN);
    }
  }, [currentIndex, navigation]);

  const handleSkip = useCallback(() => {
    navigation.navigate(ROUTES.LOGIN);
  }, [navigation]);

  const onScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { x: scrollX } } }],
    { useNativeDriver: false },
  );

  const onMomentumScrollEnd = useCallback((event: any) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / width);
    setCurrentIndex(index);
  }, []);

  const renderItem = useCallback(
    ({ item, index }: { item: OnboardingItem; index: number }) => (
      <OnboardingSlide item={item} index={index} />
    ),
    [],
  );

  const keyExtractor = useCallback((item: OnboardingItem) => item.id, []);

  const getItemLayout = useCallback(
    (data: any, index: number) => ({
      length: width,
      offset: width * index,
      index,
    }),
    [],
  );

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={onboardingData}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        onMomentumScrollEnd={onMomentumScrollEnd}
        scrollEventThrottle={16}
        bounces={false}
        getItemLayout={getItemLayout}
        initialNumToRender={3}
        maxToRenderPerBatch={3}
        windowSize={3}
      />

      <Pagination
        currentIndex={currentIndex}
        totalSlides={onboardingData.length}
        scrollX={scrollX}
      />

      <View style={[styles.footerContainer, { bottom: insets.bottom }]}>
        <NavigationButtons
          currentIndex={currentIndex}
          totalSlides={onboardingData.length}
          onSkip={handleSkip}
          onNext={handleNext}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  footerContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    paddingHorizontal: wp('5%'),
  },
});

export default OnboardingScreen;
