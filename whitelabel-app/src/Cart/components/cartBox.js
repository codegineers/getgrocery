import React from 'react';
import {View, ScrollView,Text} from 'react-native';
import {createFragmentContainer} from 'react-relay';
import Icon from 'react-native-vector-icons/Ionicons';

import CartItem from './cartItem';
import CartHeader from './header';
import CartTotalPrice from './totalPrice';
import styles from '../../common/styles';
import Button from '../../common/button';
import OrderRejected from './orderRejectedView';
import OrderConfirmButtons from './orderConfirmButtons';
import DeliveredButton from './deliveredButton';

class CartBox extends React.Component {
  constructor() {
    super();
    this.renderItems = this.renderItems.bind(this);
  }

  render() {
    const cartItems = this.props.viewer.carts;
    return (
      this.props.orderRejected ?
        <OrderRejected
          onReasonPress={this.props.onReasonPress}
          rejectReasons={this.props.rejectReasons} />:
        <View style={{flex:1}}>
          <CartHeader />
          <ScrollView style={{flex:1}}>
            {this.renderItems(cartItems)}
            <CartTotalPrice
              cartItems={cartItems}
              getTotalPrice={this.props.getTotalPrice} />
              {this.props.order.status=='accepted' ?
                <DeliveredButton method={this.props.onOrderDelivered}/>:
                <OrderConfirmButtons
                onConfirmationOrder={this.props.onConfirmationOrder}
                />
              }
          </ScrollView>
        </View>
    )
  }

  renderItems(cartItems) {
    if(cartItems.edges.length==0) { return null };
    return cartItems.edges.map(cartItem=>{
      return (
        <CartItem
          key={cartItem.node.id}
          edit={this.props.edit}
          goToUpdateCart={this.props.goToUpdateCart}
          viewerId={this.props.viewer.id}
          deleteCartItem={this.props.deleteCartItem}
          item={cartItem.node}
        />
      )
    })
  }

}

module.exports = createFragmentContainer(
  CartBox,
  graphql`
    fragment cartBox_viewer on viewer {
      id
      carts(first:$first,OrderId:$OrderId,status:$status, UserId: $UserId)
      @connection(key: "items_carts", filters:["UserId","OrderId","status"]) {
        edges {
          cursor
          node {
            id
            name
            price
            quantity
          }
        }
      }
    }
  `
)
