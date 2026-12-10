
import React, { useEffect } from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import RootNavigator from './src/navigation/RootNavigator';
import Toast from 'react-native-toast-message';
// import Global from "./src"
import {
  requestNotificationPermission,
  getFCMToken,
  notificationListener,
} from './src/services/notificationService'
import { Alert } from 'react-native';

export default function App() {
useEffect(() => {
  const unsubscribe = notificationListener();

  return () => {
    if (typeof unsubscribe === 'function') {
      unsubscribe();
    }
  };
}, []);
  
// useEffect(() => {
//   const initializeNotifications = async () => {
//     try {
//       const permissionGranted = await requestNotificationPermission();

//       if (permissionGranted) {
//         const token = await getFCMToken();
//         // console.log('FitLink FCM Token:', token);
//         //  Global.fcmToken = token;

//         console.log('Global FCM Token:',token);
//         // Alert.alert('FCM Token', token);
//       }
//     } catch (error) {
//       console.log('Notification initialization error:', error);
//     }
//   };

//   initializeNotifications();

//   const unsubscribe = notificationListener();

//   return () => {
//     if (typeof unsubscribe === 'function') {
//       unsubscribe();
//     }
//   };
// }, []);


  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
        <RootNavigator />
        <Toast />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

// .\gradlew.bat assembleRelease