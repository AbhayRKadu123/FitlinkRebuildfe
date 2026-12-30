
import React, { useEffect } from 'react';

import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

import RootNavigator from './src/navigation/RootNavigator';
import Toast from 'react-native-toast-message';

import {
  notificationListener,
  listenForTokenRefresh,
  requestNotificationPermission
} from './src/services/notificationService';

import API from './src/api/api';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
// import "./src/config/googleAuth"
import { getData } from './src/utils/storage'; // Adjust if your storage helper has a different path

export default function App() {

useEffect(() => {

  // Ask notification permission when app loads
  const askNotificationPermission = async () => {
    const permissionGranted = await requestNotificationPermission();

    console.log('Notification permission granted:', permissionGranted);
  };

  askNotificationPermission();

  // Listen for incoming notifications
  const unsubscribeNotification = notificationListener();

  // Listen for FCM token changes
  const unsubscribeTokenRefresh = listenForTokenRefresh(
    async newToken => {
      console.log('New FCM token:', newToken);

      try {
        const token = await getData('token');

        // Only register token if user is logged in
        if (token && newToken) {
          await API.post('/notifications/register-token', {
            fcmToken: newToken,
          });

          console.log('Updated FCM token in backend');
        }
      } catch (error) {
        console.log(
          'FCM token update error:',
          error.response?.data || error.message,
        );
      }
    },
  );

  return () => {
    if (typeof unsubscribeNotification === 'function') {
      unsubscribeNotification();
    }

    if (typeof unsubscribeTokenRefresh === 'function') {
      unsubscribeTokenRefresh();
    }
  };
}, []);
useEffect(() => {
  GoogleSignin.configure({
    webClientId: '112268731920-hvf39vcjn3o1gqa9pfp1hnqcithpd2r2.apps.googleusercontent.com',
    offlineAccess: false,
  });
}, []);

  // useEffect(() => {
  //   // Listen for incoming notifications
  //   const unsubscribeNotification = notificationListener();

  //   // Listen for FCM token changes
  //   const unsubscribeTokenRefresh = listenForTokenRefresh(
  //     async newToken => {
  //       console.log('New FCM token:', newToken);

  //       try {
  //         const token = await getData('token');

  //         // Only register token if user is logged in
  //         if (token && newToken) {
  //           await API.post('/notifications/register-token', {
  //             fcmToken: newToken,
  //           });

  //           console.log('Updated FCM token in backend');
  //         }
  //       } catch (error) {
  //         console.log(
  //           'FCM token update error:',
  //           error.response?.data || error.message,
  //         );
  //       }
  //     },
  //   );

  //   return () => {
  //     if (typeof unsubscribeNotification === 'function') {
  //       unsubscribeNotification();
  //     }

  //     if (typeof unsubscribeTokenRefresh === 'function') {
  //       unsubscribeTokenRefresh();
  //     }
  //   };
  // }, []);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <RootNavigator />
        <Toast />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
