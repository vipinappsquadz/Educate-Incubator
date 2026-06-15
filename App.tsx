import React, { useEffect, useState } from 'react';
import RootNavigator from './src/app/navigation/RootNavigator';
import { PersistGate } from 'redux-persist/integration/react';
import { Provider } from 'react-redux';
import { store, persistor } from './src/app/redux/store/store';
import RealmService from './src/database/RealmService';
import SyncService from './src/services/Offline/SyncService';
import { Text, View } from 'react-native';

const App = () => {
  const [isDbReady, setIsDbReady] = useState(false);

  useEffect(() => {
    initializeDatabase();
  }, []);

  const initializeDatabase = async () => {
    try {
      await RealmService.initialize();
      setIsDbReady(true);

      // Start auto-sync every 5 minutes
      SyncService.startAutoSync(5);

      // Initial sync
      await SyncService.syncPendingData();
    } catch (error) {
      console.error('Database initialization failed:', error);
    }
  };

  if (!isDbReady) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Loading offline database...</Text>
      </View>
    );
  }

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <RootNavigator />
      </PersistGate>
    </Provider>
  );
};

export default App;
