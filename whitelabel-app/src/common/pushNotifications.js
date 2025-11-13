import NotificationsIOS from 'react-native-notifications';

export const pushNotification = (message) =>
  NotificationsIOS.localNotification({
    alertBody: message,
    alertTitle: "Pending Order",
    soundName: "chime.aiff",
    silent: false
  });
