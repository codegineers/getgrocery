import React from 'react';
import {QueryRenderer} from 'react-relay';

import environment from '../../createRelayEnvironment';
import query from '../GraphQLQueries/getCart';
import NotificationsIOS from 'react-native-notifications';

import orderDelivered from './mutations/orderDelivered';
import onOrderConfirmation from './mutations/onOrderConfirmation';
import CartBox from './components/cartBox';

class Cart extends React.Component {
  constructor(props) {
    super(props);
    this.state={
      orderRejected:false,
      rejectReasons:["Stock not available", "Rider not available"]
    }
    this.onConfirmationOrder=this.onConfirmationOrder.bind(this);
    this.onReasonPress=this.onReasonPress.bind(this);
    this.onOrderDelivered = this.onOrderDelivered.bind(this);
  }

  onConfirmationOrder(bool) {
    if(bool) {
      onOrderConfirmation(this.props.order.id, 'accepted', null);
      this.props.navigator.pop();
      return;
    }
    this.setState({orderRejected:true})
  }

  onOrderDelivered() {
    orderDelivered(this.props.order.id);
    this.props.navigator.pop();
  }

  onReasonPress(reason) {
    onOrderConfirmation(this.props.order.id, 'rejected', reason);
    this.props.navigator.pop();
  }

  render() {
    const variables = {
      UserId:this.props.UserId,
      status: ["confirmed","accepted","delivered"],
      OrderId: this.props.order.id,
      first:20
    }
    return (
      <QueryRenderer
        environment={environment}
        query={query}
        variables={variables}
        render={({error, props}) => {
          if(props) {
            return (
              <CartBox
              onReasonPress={this.onReasonPress}
              rejectReasons={this.state.rejectReasons}
              orderRejected={this.state.orderRejected}
              onOrderDelivered={this.onOrderDelivered}
              onConfirmationOrder={this.onConfirmationOrder}
              getTotalPrice={this.getTotalPrice}
              viewer={props.viewer}
              order={this.props.order}
              />
            )
          }
          return null;
        }
      }/>
    )
  }

  getTotalPrice(cartItems) {
    let total=0;
      cartItems.edges.map(cartItem=>{
        total+=(cartItem.node.price*cartItem.node.quantity);
      })
    return total
  }

}

export default Cart;
