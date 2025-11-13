import {AlertIOS, Alert} from 'react-native';

const AlertMessage = (message) => {
  Alert.alert(message)
}

const AlertPrompt = (message,method) => {
  Alert.alert(
    "Warning",
    message,
    [
      {text: 'Cancel'},
      {text: "Okay", onPress: () => method()}
    ],
  );
}

export {AlertMessage, AlertPrompt};
