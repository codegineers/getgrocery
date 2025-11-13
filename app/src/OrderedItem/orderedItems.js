import React from 'react';
import {QueryRenderer} from 'react-relay';

import Loading from '../common/loading';
import environment from '../../createRelayEnvironment';
import query from '../GraphQLQueries/getOrderedCart';

import User from '../Realm/queries/user';
const user = new User();

import OrderedItemBox from './components/orderedItemBox';

class OrderedItems extends React.Component {
  constructor(props) {
    super(props);
    this.props.navigator.setOnNavigatorEvent(this.onNavigatorEvent.bind(this));
  }

  onNavigatorEvent(event) {
    if(event.selectedTabIndex==1) {
      this.props.navigator.setTabBadge({badge:null})
    }
  }

  getTotalPrice(orderedItems) {
    let total=0;
    orderedItems.edges.map(orderedItem=>{
      total+=(orderedItem.node.price*orderedItem.node.quantity);
    })
    return total
  }

  render() {
    const variables = {
      UserId:user.getUser()[0].id,
      status:[this.props.status],
      OrderId: this.props.OrderId,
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
              <OrderedItemBox
              getTotalPrice={this.getTotalPrice}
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
}

export default OrderedItems;
