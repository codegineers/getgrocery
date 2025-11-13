import {QueryRenderer, commitMutation, config} from 'react-relay';
import { ConnectionHandler } from 'relay-runtime'
import environment from '../../../createRelayEnvironment';

import Shop from '../../Realm/queries/shop';
const shopObj = new Shop();

import mutation from '../../GraphQLQueries/mutations/addNewShopItem';

const shop = shopObj.getShop();

export default function(name,price,subCategoryId,viewerId,navigator) {
  const variables = {
    input: {
      item: {name: name, price: price},
      ShopId: shop[0].id,
      SubCategoryId: subCategoryId
    }
  }
  commitMutation(
    environment,
    {
      mutation,
      variables,
      onCompleted: (res, errors) => {navigator.dismissModal({})},
      onError: err => console.log(err),
      updater: (store) => {
        const createPostField = store.getRootField('addNewShopItem')
        const newItem = createPostField.getLinkedRecords('edges')
        const viewerProxy = store.get(viewerId)
        const connection = ConnectionHandler.getConnection(viewerProxy, 'item_shopItems', {ShopId:shop[0].id,SubCategoryId:subCategoryId})
        ConnectionHandler.insertEdgeAfter(connection, newItem)
      }
    }
  )
}
