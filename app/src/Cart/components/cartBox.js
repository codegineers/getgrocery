import React from 'react';
import {View,ScrollView, Text} from 'react-native';
import {createFragmentContainer} from 'react-relay';
import Icon from 'react-native-vector-icons/Ionicons';

import CartItem from './cartItem';
import WarningBar from '../../common/warningBar';
import EmptyCart from '../../common/emptyMessage';
import CartHeader from './header';
import InfoHeader from './infoHeader';
import CartTotalPrice from './totalPrice';
import UserInfo from './deliveryAddress';
import DeliveryAddress from './deliveryAddress';
import styles from '../../common/styles';
import Button from '../../common/button';
import shopStore from '../../Stores/shopStore';

class CartBox extends React.Component {
  constructor(props) {
    super(props);
    this.renderItems = this.renderItems.bind(this);
  }

  render() {
    let user = this.props.user.getUser()[0];
    const cartItems = this.props.viewer.carts;
    if(cartItems==null)
      return <EmptyCart
              message={"Your Cart Is Empty"}
              icon={ <Icon name={"ios-cart-outline"} style={{fontSize:100}} /> }
            />

    return (
      cartItems.edges.length<1 ?
        <EmptyCart
          message={"Your Cart Is Empty"}
          icon={ <Icon name={"ios-cart-outline"} style={{fontSize:100}} /> }
        />:
        <View style={{flex:1, backgroundColor:"#f1f1f1"}}>
            {this.props.getTotalPrice(cartItems) < this.props.user.minOrder ?
              <WarningBar message={"Minimum Order is Rs "+this.props.user.minOrder} />:null
            }
            <CartHeader edit={this.props.edit} setEdit={this.props.setEdit} />
            <ScrollView style={{flex:1,backgroundColor:"white"}}>
              {this.renderItems(cartItems)}
              <CartTotalPrice
                cartItems={cartItems}
                getTotalPrice={this.props.getTotalPrice} />
              <InfoHeader
              goToChangeAddress={this.props.goToChangeAddress} />
              <UserInfo
                title={"Mobile"}
                info={this.props.mobile} />
              <DeliveryAddress
                title={"Deliver To"}
                info={this.props.deliveryAddress} />
              <View style={styles.cartConfirmButton}>
                <Button
                title={"Request Order"}
                method={this.props.requestOrder}
                type={cartItems.edges}
                />
              </View>
          </ScrollView>
      </View>
    )
  }

  renderItems(cartItems) {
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
      carts(first:$first,UserId: $UserId, status:$status)
      @connection(key: "items_carts", filters:["UserId", "status"]) {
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
