import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import PickupRequestScreen from './src/screens/PickupRequestScreen';
import PickupHistoryScreen from './src/screens/PickupHistoryScreen';
import CollectorDashboardScreen from './src/screens/CollectorDashboardScreen';

const Stack = createNativeStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="PickupRequest" component={PickupRequestScreen} />
        <Stack.Screen name="PickupHistory" component={PickupHistoryScreen} />
        <Stack.Screen name="CollectorDashboard" component={CollectorDashboardScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
