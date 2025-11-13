import {QueryRenderer, commitMutation, config} from 'react-relay';
import environment from '../../../createRelayEnvironment';
import { ConnectionHandler } from 'relay-runtime'

import User from '../../Realm/queries/user';
const user = new User();

import mutation from '../../GraphQLQueries/mutations/deleteCartItem';

export default function(OrderItem, viewerId) {
  const variables = {
    input: {
      OrderItemId: OrderItem.id
    }
  }
  commitMutation (
    environment,
    {
      mutation,
      variables,
      updater: (store) => {
        const deletedRoot = store.getRootField('deleteCartItem');
        const deletedId = deletedRoot.getValue('deletedId');
        const viewerProxy = store.get(viewerId);
        const connection = ConnectionHandler.getConnection(viewerProxy, 'items_carts', {UserId:user.getUser()[0].id, status:["pending"]});
        ConnectionHandler.deleteNode(connection, deletedId);
        user.decreaseTotal(OrderItem.price*OrderItem.quantity);
      },
    }
  )
}
