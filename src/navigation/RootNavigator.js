
import React, { useEffect, useState } from 'react';
import {
  View,
  ActivityIndicator,
  StyleSheet,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import AuthNavigator from './AuthNavigator';
import AppTabs from './AppTabs';
import { navigationRef } from './NavigationService';

import {
  getToken,
  saveUser,
  // clearStorage,
} from '../utils/storage';
import { clearStorage } from '../storage/storage';

import { GetUserDetail } from '../utils/GetUserDetail';
const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  const [initialRoute, setInitialRoute] = useState(null);

  useEffect(() => {
    checkLoginStatus();
  }, []);

  const checkLoginStatus = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      // Alert.alert(token)

      if (!token) {
        setInitialRoute('Auth');
        return;
      }
      const response = await GetUserDetail();

      if(response.user){
        // Alert.alert(`${response.user.name||"name"}`)
      setInitialRoute('Main');
return;


      }else{
 setInitialRoute('Auth');
 return;

      }
      


      


    


    } catch (error) {
      console.log(
        'Persistent login error:',
        error.response?.data || error.message
      );
      // Alert.alert("err in maint ab")

      await clearStorage();
      setInitialRoute('Auth');
    }
  };

  // Show loader while checking login
  if (!initialRoute) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator
        initialRouteName={initialRoute}
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Auth" component={AuthNavigator} />
        <Stack.Screen name="Main" component={AppTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
});
