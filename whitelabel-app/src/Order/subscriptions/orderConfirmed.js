import { requestSubscription } from 'react-relay';
import {ConnectionHandler} from 'relay-runtime';

import Shop from '../../Realm/queries/shop';
const shop = new Shop();

import subscription from '../../GraphQLQueries/subscriptions/orderConfirmed';
import environment from '../../../createRelayEnvironment';
import {pushNotification} from '../../common/pushNotifications';

export default function() {
  const variables = {
    ShopId: shop.getShop()[0].id
  }

  requestSubscription(
  environment,
  {
    subscription,
    variables,
    onCompleted: (res, err) => {
      console.log(res)
      console.log(err)
    },
    updater: (store, res) => {
      const rootField = store.getRootField('orderConfirmed');
      const newOrder = rootField.getLinkedRecord('node');
      const viewer = store.getRoot().getLinkedRecord('viewer');
      const connection = ConnectionHandler.getConnection(
        viewer,
        'shop_orders',
        {ShopId:shop.getShop()[0].id}
      );
      if(connection) {
        const edge = ConnectionHandler.createEdge(store, connection, newOrder, 'shop_orders')
        ConnectionHandler.insertEdgeBefore(connection, edge);
        pushNotification("You have an order from " + res.orderConfirmed.node.user.deliveryAddress);
      }
    },
    onError: error => console.error(error),
    onNext: (response) => {console.log(response)}
  });

}
