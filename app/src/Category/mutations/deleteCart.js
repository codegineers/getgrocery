import {QueryRenderer, commitMutation, config} from 'react-relay';
import environment from '../../../createRelayEnvironment';
import { ConnectionHandler } from 'relay-runtime'

import User from '../../Realm/queries/user';
const user = new User();

import mutation from '../../GraphQLQueries/mutations/deleteCart';

export default function(UserId) {
  const variables = {
    input: {
      UserId: UserId
    }
  }
  commitMutation(
    environment,
    {
      mutation,
      variables,
      updater: (store, res) => {
        const deletedRoot = store.getRootField('deleteCart');
        const deletedIds = deletedRoot.getLinkedRecords('edges');
        const viewer = store.getRoot().getLinkedRecord('viewer');
        const connection = ConnectionHandler.getConnection(viewer, 'items_carts', {UserId:UserId, status:["pending"]})
        if(connection) {
          res.deleteCart.edges.map(one=>{
            ConnectionHandler.deleteNode(connection, one.node.id);
          });
          user.setCartEmpty();
        }
      }
    }
  )
}
