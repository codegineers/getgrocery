import React from 'react';
import {Platform} from 'react-native';
import {Navigation} from 'react-native-navigation';
import Icon from 'react-native-vector-icons/Ionicons';
import {Answers} from 'react-native-fabric';
import OneSignal from 'react-native-onesignal';
import SplashScreen from 'react-native-splash-screen'

import User from './src/Realm/queries/user';
import createDemoUser from './src/authentication/mutations/createUser';
import {registerScreens} from './src/screens';
import { iconsMap, iconsLoaded } from './src/app-icons';
import {appStyle,tabsStyle} from './src/common/appStyle';
import {navigatorStyle} from './src/common/navigatorStyle';

registerScreens();
const userObj = new User();

export default class App {
  constructor() {
    this.getIcons();
    let user = userObj.getUser();
    if(user.length==0) {
      createDemoUser('null');
      return;
    }
    Answers.logLogin('Email', true, {user: user[0].id});
  }

  async getIcons() {
    try {
      const iconPromise = await iconsLoaded;
      this.startApp();
    }
    catch(err) {
      return err
    }
  }

  startApp() {
    return Navigation.startTabBasedApp({
      tabs: [
        {
          label: 'Shops',
          screen: 'shop',
          icon: iconsMap['store'],
          title: 'Shops',
          navigatorStyle: navigatorStyle()
        },
        {
          label: 'Orders',
          screen: 'orders',
          icon: iconsMap['truck'],
          title: 'Order History',
          navigatorStyle: navigatorStyle()
        },
        {
          label: 'Cart',
          screen: 'cart',
          icon: iconsMap['ios-cart'],
          title: 'Cart',
          navigatorStyle: navigatorStyle()
        },
        // {
        //   label: 'Settings',
        //   screen: 'settings',
        //   icon: iconsMap['ios-cog'],
        //   title: 'Settings',
        //   navigatorStyle: navigatorStyle()
        // }
      ],
      appStyle,
      tabsStyle
    })
  }
}
