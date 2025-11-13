import React from 'react';
import {Navigation} from 'react-native-navigation';
import NotificationsIOS from 'react-native-notifications';
import {AppState} from 'react-native';

import {registerScreens} from './src/screens';
import Icon from 'react-native-vector-icons/Ionicons';
import { iconsMap, iconsLoaded } from './src/app-icons';

registerScreens();

export default class App {
  constructor() {
    this.getIcons();
    NotificationsIOS.requestPermissions();
  }

  async getIcons()  {
    try {
      const iconPromise = await iconsLoaded;
      this.startApp();
    }
    catch(err) {
      return err
    }
  }

  startApp() {
    Navigation.startSingleScreenApp({
      screen: {
        screen: 'checkLogin',
        title: '',
      },
    })
  }
}
