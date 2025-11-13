import { requestSubscription } from 'react-relay';
import {Platform} from 'react-native';
import {ConnectionHandler} from 'relay-runtime';

import User from '../../Realm/queries/user';
const user = new User();

import subscription from '../../GraphQLQueries/subscriptions/customerOrder';
import environment from '../../../createRelayEnvironment';
import AndroidToast from '../../common/androidToast';
import {pushNotification} from '../../common/pushNotification';

export default function(navigator) {
  const UserId = user.getUser()[0] ? user.getUser()[0].id:null;

  const variables = {
    UserId: UserId
  }

  requestSubscription (
  environment,
  {
    subscription,
    variables,
    updater: (store, res) => {
      const rootField = store.getRootField('customerOrder');
      const orderNode = rootField.getLinkedRecord('node');
      const orderStatus = orderNode.getValue('status');
      const orderedAt = orderNode.getValue('orderedAt');
      const viewer = store.getRoot().getLinkedRecord('viewer');
      const connection = ConnectionHandler.getConnection(
        viewer,
        'customer_orders',
        {UserId:UserId}
      );
      let customerOrder = res.customerOrder.node;
      checkOrderStatus(navigator,
        customerOrder,
        orderStatus,
        orderNode,
        store,
        connection,
        orderedAt
      );
    }
  });

}

function checkOrderStatus(navigator, customerOrder, orderStatus, orderNode, store, connection, orderedAt) {
  if(orderStatus=='confirmed') {
    let edge = ConnectionHandler.createEdge(store, connection, orderNode, 'customer_orders')
    ConnectionHandler.insertEdgeBefore(connection, edge);
    showNotification(navigator, customerOrder);
  } else {
    connection.setValue(orderStatus, 'status');
    connection.setValue(orderedAt, 'orderedAt');
    showNotification(navigator, customerOrder);
    pushNotification(customerOrder.status, customerOrder.shop.name);
  }
}


function showNotification(navigator, res) {
  if(Platform.OS=='ios') {
    navigator.showInAppNotification(
      {
        screen:'notification',
        passProps:{text:res.status}
      }
    );
  } else {
    AndroidToast(res.status);
  }
}
