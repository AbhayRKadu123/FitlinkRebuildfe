
import {
  getMessaging,
  requestPermission,
  getToken,
  onMessage,
  onNotificationOpenedApp,
  getInitialNotification,
  AuthorizationStatus,
} from '@react-native-firebase/messaging';

import { Alert } from 'react-native';
import {
  PermissionsAndroid,
  Platform,
} from 'react-native';
const messagingInstance = getMessaging();

// Request notification permission
import {
  // getMessaging,
  onTokenRefresh,
} from '@react-native-firebase/messaging';

// const messagingInstance = getMessaging();

export const listenForTokenRefresh = (callback) => {
  return onTokenRefresh(messagingInstance, callback);
};
// export const requestNotificationPermission = async () => {
//   try {
//     const authStatus = await requestPermission(messagingInstance);

//     return (
//       authStatus === AuthorizationStatus.AUTHORIZED ||
//       authStatus === AuthorizationStatus.PROVISIONAL
//     );
//   } catch (error) {
//     console.log('Notification permission error:', error);
//     return false;
//   }
// };
export const requestNotificationPermission = async () => {
  try {
    if (Platform.OS !== 'android' || Platform.Version < 33) {
      return true;
    }

    const permission = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
    );

    console.log('Notification permission result:', permission);

    return permission === PermissionsAndroid.RESULTS.GRANTED;

  } catch (error) {
    console.log('Notification permission error:', error);
    return false;
  }
};

// Generate FCM token
export const getFCMToken = async () => {
  try {
    const token = await getToken(messagingInstance);
    console.log('FitLink FCM Token:', token);
    return token;
  } catch (error) {
    console.log('FCM Token Error:', error);
    return null;
  }
};

// Listen for notifications
// export const notificationListener = () => {
//   const unsubscribeFunctions = [];

//   const foregroundUnsubscribe = onMessage(
//     messagingInstance,
//     async remoteMessage => {
//       console.log('Foreground notification:', remoteMessage);

//       const title = remoteMessage.notification?.title || 'FitLink';
//       const body =
//         remoteMessage.notification?.body ||
//         'You have a new notification';

//       Alert.alert(title, body);
//     },
//   );

//   unsubscribeFunctions.push(foregroundUnsubscribe);

//   const openedUnsubscribe = onNotificationOpenedApp(
//     messagingInstance,
//     remoteMessage => {
//       console.log('Notification opened:', remoteMessage);
//     },
//   );

//   unsubscribeFunctions.push(openedUnsubscribe);

//   getInitialNotification(messagingInstance)
//     .then(remoteMessage => {
//       if (remoteMessage) {
//         console.log('App opened from notification:', remoteMessage);
//       }
//     })
//     .catch(error => {
//       console.log('Initial notification error:', error);
//     });

//   return () => {
//     unsubscribeFunctions.forEach(unsubscribe => {
//       if (typeof unsubscribe === 'function') {
//         unsubscribe();
//       }
//     });
//   };
// };

import { displayLocalNotification } from './localNotificationService';

export const notificationListener = () => {
  const unsubscribeFunctions = [];

  const foregroundUnsubscribe = onMessage(
    messagingInstance,
    async remoteMessage => {
      console.log('Foreground notification:', remoteMessage);

      const title = remoteMessage.notification?.title || 'FitLink';
      const body =
        remoteMessage.notification?.body ||
        'You have a new notification';

      await displayLocalNotification(title, body);
    },
  );

  unsubscribeFunctions.push(foregroundUnsubscribe);

  // Keep your existing background-open listeners here.

  return () => unsubscribeFunctions.forEach(unsubscribe => unsubscribe());
};