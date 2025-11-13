import {QueryRenderer, commitMutation, config} from 'react-relay';
import { ConnectionHandler } from 'relay-runtime'
import environment from '../../../createRelayEnvironment';

import Shop from '../../Realm/queries/shop';
const shopObj = new Shop();

import mutation from '../../GraphQLQueries/mutations/deleteShopItem';

const shop = shopObj.getShop();

export default function(ItemId, viewerId, subCategoryId, navigator) {
  const variables = {
    input: {
      item: {id: ItemId},
      ShopId: shop[0].id
    }
  }
  commitMutation(
    environment,
    {
      mutation,
      variables,
      onCompleted: (res, errors) => {navigator.dismissModal();},
      onError: err => console.log(err),
      updater: (store) => {
        const deletedRoot = store.getRootField('deleteShopItem')
        const deletedId = deletedRoot.getValue('deletedId')
        const viewerProxy = store.get(viewerId)
        const connection = ConnectionHandler.getConnection(viewerProxy, 'item_shopItems', {ShopId:shop[0].id,SubCategoryId:subCategoryId})
        ConnectionHandler.deleteNode(connection, deletedId)
      }
    }
  )
}
