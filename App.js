import 'react-native-get-random-values';
import React from 'react';
import { Provider } from 'react-redux';
import { Amplify, Analytics } from 'aws-amplify';
import { withAuthenticator } from 'aws-amplify-react-native';



import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import store from './store';
import config from './aws-exports';

import { BannedList, Camera, Results, Categories } from './components/';

Amplify.configure(config);
Analytics.disable();

const Stack = createNativeStackNavigator();

function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Banned"
      screenOptions={{ headerShown: false }} // replaces headerMode: 'none'
    >
      <Stack.Screen name="Banned" component={BannedList} />
      <Stack.Screen name="Categories" component={Categories} />
      <Stack.Screen name="BarScan" component={Camera} />
      <Stack.Screen name="Results" component={Results} />
    </Stack.Navigator>
  );
}

function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </Provider>
  );
}

export default withAuthenticator(App, true);
