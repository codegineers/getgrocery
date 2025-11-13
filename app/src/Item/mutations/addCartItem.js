import {QueryRenderer, commitMutation, config} from 'react-relay';
import environment from '../../../createRelayEnvironment';
import { ConnectionHandler } from 'relay-runtime';
import {Answers} from 'react-native-fabric';

import User from '../../Realm/queries/user';
const user = new User();

import mutation from '../../GraphQLQueries/mutations/addCartItem';

export default function(item, viewerId, ShopId, navigator) {
  const variables = {
    input: {
      item: {id:item.id, name: item.name, quantity: item.quantity, price: item.price},
      ShopId: ShopId,
      UserId: user.getUser()[0].id,
    }
  }
  commitMutation(
    environment,
    {
      mutation,
      variables,
      optimisticUpdater: (store) => {
        let total = item.price*item.quantity;
        user.increaseTotal(total);
        setBadge(navigator);
        user.isShopSelected(true);
        let quantity = String(item.quantity);
        Answers.logAddToCart(item.price, 'PKR', item.name, quantity)
      },
      updater: (store, res) => {
        if(!shouldUpdate(res, variables)){return};
        const createPostField = store.getRootField('addCartItem')
        const newItem = createPostField.getLinkedRecords('edges')
        const viewerProxy = store.get(viewerId)
        const connection = ConnectionHandler.getConnection(viewerProxy, 'items_carts', {UserId:user.getUser()[0].id, status:["pending"]})
        if(connection) {
          ConnectionHandler.insertEdgeAfter(connection, newItem)
        }
      }
    }
  )
}

function shouldUpdate(res, variables) {
  let checkToUpdate = true;
  res.addCartItem.edges.map(item=>{
    if(variables.input.item.quantity!=item.node.quantity) {
       checkToUpdate=false;
       return checkToUpdate;
      }
  })
   return checkToUpdate;
}

function setBadge(navigator, price) {
  navigator.setTabBadge({
    tabIndex:2,
    badge: 'Rs. '+user.getTotal()
  })
}
