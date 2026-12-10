
import notifee, { AndroidImportance } from '@notifee/react-native';

export const displayLocalNotification = async (title, body) => {
  await notifee.createChannel({
    id: 'default',
    name: 'FitLink Notifications',
    importance: AndroidImportance.HIGH,
  });

  await notifee.displayNotification({
    title,
    body,
    android: {
      channelId: 'default',
      smallIcon: 'ic_launcher',
      pressAction: {
        id: 'default',
      },
    },
  });
};
