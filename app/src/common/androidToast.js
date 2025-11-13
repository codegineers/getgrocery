import {ToastAndroid} from 'react-native';

export default function(status) {
  ToastAndroid.show(
    status=='confirmed' ?
      "Your order is on pending, please wait...":
      "Your order was " + status,
      ToastAndroid.LONG
  )
}
