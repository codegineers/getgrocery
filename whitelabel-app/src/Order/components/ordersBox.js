import React from 'react';
import {View, Text, ScrollView} from 'react-native';
import {createFragmentContainer} from 'react-relay';
// import {pushNotification} from '../../common/pushNotifications';
import OrderType from './orderTypes';
import OrderItem from './orderItem';
import orderSubscriptions from '../subscriptions/orderConfirmed';

class OrdersBox extends React.Component {
  constructor(props) {
    super(props);
    this.renderOrders = this.renderOrders.bind(this);
  }

  componentDidMount() {
    orderSubscriptions();
  }

  render() {
    const orders = this.props.viewer.orders;
    return (
      <ScrollView style={{flex:1}}>
        <OrderType
        heading={"Active Orders"}
        type={["accepted", "confirmed"]}
        orders={orders}
        renderOrders={this.renderOrders} />

        <OrderType
        heading={"Past Orders"}
        type={["delivered", "delivered"]}
        orders={orders}
        renderOrders={this.renderOrders} />
      </ScrollView>
    )
  }

  renderOrders(orders, type) {
    if(orders.edges.length==0) { return null };
    return orders.edges.map(order=>{
      return (
        order.node.status==type[0] || order.node.status==type[1] ?
        <OrderItem
        key={order.node.id}
        order={order.node}
        goToOrderDetails={this.props.goToOrderDetails} /> :
        null
      )
    })
  }

}

module.exports = createFragmentContainer(
  OrdersBox,
  graphql`
    fragment ordersBox_viewer on viewer {
      orders(ShopId: $ShopId, first: $first)
            @connection(key: "shop_orders", filters:["ShopId"]
      ) {
        edges {
          node {
            id
            status
            orderedAt
            user {
              id
              mobile
              deliveryAddress
            }
          }
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  `
)
