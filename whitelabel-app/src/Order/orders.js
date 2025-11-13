import React from 'react';
import {Text, AppState} from 'react-native';
import {QueryRenderer} from 'react-relay';

import OrdersBox from './components/ordersBox';

import environment from '../../createRelayEnvironment';
import query from '../GraphQLQueries/getOrders';

import Shop from '../Realm/queries/shop';
const shop = new Shop();

class Orders extends React.Component {
  constructor(props) {
    super(props);
    this.goToOrderDetails = this.goToOrderDetails.bind(this)
  }

  render() {
    return (
      <QueryRenderer
        environment={environment}
        variables={{ShopId: shop.getShop()[0].id, first:20}}
        query={query}
        render={({error, props}) => {
          if(props) {
            return (
              <OrdersBox
              navigator={this.props.navigator}
              goToOrderDetails={this.goToOrderDetails}
              viewer={props.viewer}
              />
            )
          }
          return <Text>You haven't received any order</Text>
        }
      }
    />
    )
  }

  goToOrderDetails(UserId, order) {
    this.props.navigator.push({
      screen: 'cart',
      title: "Order Details",
      passProps: {UserId: UserId, order:order}
    })
  }

}

export default Orders;
