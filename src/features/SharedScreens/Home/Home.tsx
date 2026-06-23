
import React, { useState, useCallback, useMemo } from 'react';
import { StyleSheet, View, FlatList, RefreshControl } from 'react-native';
import { Colors } from '../../../app/constants/colors';
import { hp, wp } from '../../../shared/utils/responsive';
import HomeHeader from './components/HomeHeader';
import HomeTabs from './components/HomeTabs';
import PostCard from './components/PostCard';
import StartupSection from './components/StartupSection';
import FloatingActionButton from './components/FloatingActionButton';
import { samplePosts, sampleStartups } from './hooks/mockData';
import { SafeAreaView } from 'react-native-safe-area-context';

type FeedItem =
  | {
      type: 'post';
      data: (typeof samplePosts)[number];
    }
  | {
      type: 'startup';
    };

const Home = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [posts, setPosts] = useState(samplePosts);
  const [loading, setLoading] = useState(false);
  const tabs = ['All', 'My Network', 'Opportunities'];

  const handleTabChange = useCallback((index: number) => {
    setActiveTab(index);
  }, []);

  const handleRefresh = useCallback(() => {
    setLoading(true);
    setTimeout(() => {
      setPosts(samplePosts);
      setLoading(false);
    }, 1000);
  }, []);

  const dataWithStartup = useMemo<FeedItem[]>(() => {
    const result: FeedItem[] = [];

    posts.forEach((item, index) => {
      result.push({
        type: 'post',
        data: item,
      });

      if (index === 1) {
        result.push({
          type: 'startup',
        });
      }
    });

    return result;
  }, [posts]);

  const renderItem = useCallback(
    ({ item }: { item: FeedItem }) => {
      if (item.type === 'startup') {
        return <StartupSection startups={sampleStartups} />;
      }
      return <PostCard item={item.data} showConnectButton={activeTab !== 1} />;
    },
    [activeTab],
  );

  const keyExtractor = useCallback((item: FeedItem, index: number) => {
    return item.type === 'startup' ? `startup_${index}` : item.data.id;
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <HomeHeader
        onProfilePress={() => {}}
        onNotificationPress={() => {}}
        notificationCount={8}
      />

      <HomeTabs
        tabs={tabs}
        activeTab={activeTab}
        onTabPress={handleTabChange}
      />

      <FlatList
        data={dataWithStartup}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.postsList}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={handleRefresh}
            colors={[Colors.btnBackground]}
            tintColor={Colors.btnBackground}
          />
        }
      />

      <FloatingActionButton onPress={() => console.log('Add post')} />
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    height: hp(100),
    backgroundColor: Colors.homebackground || '#F5F5F5',
    paddingHorizontal: wp(4),
  },
  postsList: {
    paddingVertical: hp(1.5),
    paddingBottom: hp(10),
  },
});
