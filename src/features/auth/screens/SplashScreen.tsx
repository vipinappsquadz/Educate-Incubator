import React, { useEffect } from 'react';
import {
  StyleSheet,
  View,
  useColorScheme,
  StatusBar,
  Text,
  Image,
} from 'react-native';

// import Video from 'react-native-video';
import RNBootSplash from 'react-native-bootsplash';
import { hp, wp } from '../../../shared/utils/responsive';

const SplashScreen = ({ navigation }: any) => {
  const isDark = useColorScheme() === 'dark';

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      /*
      API CALLS
    */

      /*
      TOKEN CHECK
    */

      await new Promise(resolve => setTimeout(() => resolve(true), 3000));

      const token = false;

      navigation.replace(token ? 'MainTabs' : 'Auth');
    } catch (error) {
      console.log(error);
      navigation.replace('Auth');
    } finally {
      RNBootSplash.hide({
        fade: true,
      });
    }
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: isDark ? '#000' : '#FFF',
        },
      ]}
    >
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <Image
        source={require('../../../assets/images/Splash.png')}
        style={styles.img}
        resizeMode="contain"
      />
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  img: {
    width: wp('60%'),
    height: hp('60%'),
  },
});
