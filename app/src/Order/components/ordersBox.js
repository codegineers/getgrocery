import React from 'react';
import {View, Text, ScrollView, AppState, Platform, FlatList} from 'react-native';
import {createRefetchContainer, createFragmentContainer} from 'react-relay';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

import RefetchQuery from '../../GraphQLQueries/getOrders';
import OrderItem from './orderItem';
import EmptyOrders from '../../common/emptyMessage';
import orderSubscriptions from '../subscriptions/customerOrder';

class OrdersBox extends React.Component {
  constructor() {
    super();
    this._handleAppStateChange = this._handleAppStateChange.bind(this);
  }
  componentWillUnmount() {
    AppState.removeEventListener('change', this._handleAppStateChange);
  }

  componentDidMount() {
    AppState.addEventListener('change', this._handleAppStateChange);
    orderSubscriptions(this.props.navigator);
  }

  _handleAppStateChange(nextState) {
    if(nextState=='active') {
      this.props.relay.refetch(
        {
          UserId: this.props.UserId,
          first:20
        }
      )
    }
  }

  render() {
    const orders = this.props.viewer.orders;
    return (
      orders.edges.length==0 ?
      <EmptyOrders
        message={"You Have Not Ordered Anything"}
        icon={ <MaterialIcons name="inbox" style={{fontSize:100}} /> }
      /> :
      <View style={{flex:1,backgroundColor:"#f1f1f1"}}>
        {this.renderOrders(orders)}
      </View>
    )
  }

  renderOrders(orders) {
    return (
      <FlatList
        data={orders.edges}
        extraData={this.props}
        keyExtractor={this.keyExtractor}
        renderItem={({item}) => {
        return <OrderItem
          order={item.node}
          extraData={this.props}
          goToOrderDetails={this.props.goToOrderDetails}
          shop={item.node.shop}
          OrderId={item.node.id} />
        }
      }/>
    )
  }

  keyExtractor = (item,index) => item.node.id;

}

module.exports = createRefetchContainer(
  OrdersBox,
  graphql`
    fragment ordersBox_viewer on viewer {
      orders(UserId: $UserId, first: $first)
      @connection(key: "customer_orders", filters:["UserId"])
      {
        edges {
          node {
            id
            orderedAt
            status
            reason
            shop {
              id
              name
              location
            }
          }
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  `,
  RefetchQuery
)
