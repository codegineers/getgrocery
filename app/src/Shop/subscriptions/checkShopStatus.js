import { requestSubscription } from 'react-relay';
import {ConnectionHandler} from 'relay-runtime';

import User from '../../Realm/queries/user';
import ShopStatus from '../../common/shopStatus';
import subscription from '../../GraphQLQueries/subscriptions/shopStatus';
import environment from '../../../createRelayEnvironment';

const user = new User();

export default function(statusChanged) {
  let variables = {};
  requestSubscription(
  environment,
  {
    subscription,
    variables,
    updater: (store, res) => {
      const rootField = store.getRootField('shopStatus');
      const shopNode = rootField.getLinkedRecord('node');
      const shopStatus = shopNode.getValue('status');
      const viewer = store.getRoot().getLinkedRecord('viewer');
      const connection = ConnectionHandler.getConnection(
        viewer,
        'all_shops'
      );
      if(connection) {
        connection.setValue(shopStatus, 'status');
        statusChanged(res.shopStatus.node);
      }
    },
  });

}
