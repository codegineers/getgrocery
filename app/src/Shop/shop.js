import React from 'react';
import {Platform, NetInfo} from 'react-native';
import {QueryRenderer} from 'react-relay';
import {observer} from 'mobx-react';
import OneSignal from 'react-native-onesignal';

import User from '../Realm/queries/user';
import environment from '../../createRelayEnvironment';
import query from '../GraphQLQueries/getShops';
import ShopStore from '../Stores/shopStore';
import PhoneConnection from '../Stores/phoneConnection';

import ConnectionError from '../common/connectionError';
import ShopShimmer from '../common/shimmers/shop'
import ShopsBox from './components/shopsBox';
import {navigatorStyle} from '../common/navigatorStyle';

const user = new User();

@observer
class Shop extends React.Component {
  static navigatorStyle = {
    navBarNoBorder: true,
    topBarElevationShadowEnabled:false
  };

  constructor(props) {
    super(props);
    if(Platform.OS=='ios') OneSignal.registerForPushNotifications();
    this.goToCategories = this.goToCategories.bind(this);
    this.onIds = this.onIds.bind(this);
    this.reRender= this.reRender.bind(this);
  }

  componentDidMount() {
    OneSignal.addEventListener('ids', this.onIds);
    NetInfo.isConnected.addEventListener(
      'connectionChange',
      (hasInternetConnection) => PhoneConnection.statusChanged(hasInternetConnection)
    )
  }

  componentWillUnmount() {
    OneSignal.removeEventListener('ids', this.onIds);
  }

  onIds(token) {
    user.checkNotificationId(token.userId);
  }

  changeStatus() {
    PhoneConnection.statusChanged(false)
  }

  reRender() {
    return this.renderShops()
  }

  render() {
    if(!PhoneConnection.connected) return <ConnectionError reRender={this.reRender} />
    return this.renderShops()
  }

  renderShops() {
    return (
      <QueryRenderer
      environment={environment}
      query={query}
      variables={{location: this.props.area, first:10}}
      render={({error, props}) => {
        if(props) {
          return (
            <ShopsBox
            store={ShopStore}
            connection={PhoneConnection}
            navigator={this.props.navigator}
            viewer={props.viewer}
            goToCategories={this.goToCategories}
            goToChangeAddress={this.goToChangeAddress}
            />
          )
        }
        return <ShopShimmer />
      }
    }
      />
    )
  }

  goToCategories(shop) {
    this.props.navigator.push({
      screen: 'category',
      title: shop.name,
      passProps: {shop: shop},
      navigatorStyle: navigatorStyle()
    })
  }

}

export default Shop;
