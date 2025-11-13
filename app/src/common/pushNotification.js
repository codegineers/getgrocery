import {Platform} from 'react-native';
import PushNotification from 'react-native-push-notification';

export const pushNotification = (message, shopName) =>
  Platform.OS=='ios' ? null:
  PushNotification.localNotification({
    title: shopName,
    message: "Your order is " + message
  });
