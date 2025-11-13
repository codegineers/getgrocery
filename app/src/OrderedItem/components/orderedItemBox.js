import React from 'react';
import {View,ScrollView, Text} from 'react-native';
import {createFragmentContainer} from 'react-relay';

import OrderedItem from '../../Cart/components/cartItem';
import TotalPrice from '../../Cart/components/totalPrice';
import fontStyles from '../../common/fontStyles';

class OrderedItemBox extends React.Component {
  constructor() {
    super();
    this.renderItems = this.renderItems.bind(this);
  }

  render() {
    const orderedItems = this.props.viewer.carts;
    return (
      <View style={{flex:1}}>
        <Text style={fontStyles(19,'500',10)}>My Order</Text>
        <ScrollView style={{flex:1}}>
          {this.renderItems(orderedItems)}
          <TotalPrice
            cartItems={orderedItems}
            getTotalPrice={this.props.getTotalPrice} />
          {/* <View style={styles.cartConfirmButton}>
            <Button
            title={"Confirm Order"}
            method={this.props.confirmOrder}
            type={orderedItems.edges[0]}
            />
          </View> */}
        </ScrollView>
      </View>
    )
  }

  renderItems(orderedItems) {
    if(orderedItems.edges.length==0) { return null };
    return orderedItems.edges.map(orderedItem=>{
      return (
        <OrderedItem
          key={orderedItem.node.id}
          viewerId={this.props.viewer.id}
          item={orderedItem.node}
        />
      )
    })
  }

}

module.exports = createFragmentContainer(
  OrderedItemBox,
  graphql`
    fragment orderedItemBox_viewer on viewer {
      id
      carts(first:$first,UserId: $UserId, status: $status, OrderId: $OrderId)
      @connection(key: "orderedItem_carts", filters:["UserId", "status", "OrderId"]) {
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
