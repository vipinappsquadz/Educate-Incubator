import React from 'react';
import RootNavigator from './src/app/navigation/RootNavigator';
import { PersistGate } from 'redux-persist/integration/react';
import { Provider } from 'react-redux';
import { store,persistor } from './src/app/redux/store/store';

const App = () => {
  return(
  <Provider store={store}>
     <PersistGate loading={null} persistor={persistor}>
    <RootNavigator />
    </PersistGate>
  </Provider>
  )
};

export default App;
