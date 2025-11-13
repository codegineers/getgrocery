import React from 'react';
import {Navigation} from 'react-native-navigation';

import {registerScreens} from './src/screens';
import Icon from 'react-native-vector-icons/Ionicons';
import { iconsMap, iconsLoaded } from './src/app-icons';
registerScreens();

export default class App {
  constructor() {
    this.getIcons()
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
    Navigation.startTabBasedApp({
      tabs: [
        {
          label: 'Categories',
          screen: 'category',
          icon: iconsMap['ios-home'],
          title: 'Categories',
          navigatorStyle: {navBarBackgroundColor:'#f6f6f6'}
        },
        {
          label: 'Orders',
          screen: 'orders',
          icon: iconsMap['ios-list'],
          title: 'Orders',
          navigatorStyle: {navBarBackgroundColor:'#f6f6f6'}
        }
      ]
    })
  }
}
