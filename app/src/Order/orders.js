import React from 'react';
import {Text} from 'react-native';
import {QueryRenderer} from 'react-relay';

import OrdersBox from './components/ordersBox';
import Loading from '../common/loading';
import environment from '../../createRelayEnvironment';
import query from '../GraphQLQueries/getOrders';

import User from '../Realm/queries/user';
const user = new User();

class Orders extends React.Component {
  constructor() {
    super();
    this.goToOrderDetails = this.goToOrderDetails.bind(this)
  }

  render() {
    const variables = {
      UserId:user.getUser().length>0 ? user.getUser()[0].id:null,
      first:20
    }
    return (
      <QueryRenderer
        environment={environment}
        variables={variables}
        query={query}
        render={({error, props}) => {
          if(props) {
            return (
              <OrdersBox
              UserId={user.getUser()[0].id}
              navigator={this.props.navigator}
              goToOrderDetails={this.goToOrderDetails}
              viewer={props.viewer}
              />
            )
          }
          return <Loading animating={true} />;
        }
      }
    />
    )
  }

  goToOrderDetails(status, OrderId) {
    this.props.navigator.push({
      screen: 'orderedItems',
      title: "Order Details",
      passProps: {status: status, OrderId:OrderId}
    })
  }

}

export default Orders;
