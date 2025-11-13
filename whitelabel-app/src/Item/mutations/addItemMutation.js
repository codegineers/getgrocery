import {QueryRenderer, commitMutation, config} from 'react-relay';
import { ConnectionHandler } from 'relay-runtime'
import environment from '../../../createRelayEnvironment';

import Shop from '../../Realm/queries/shop';
const shopObj = new Shop();

import mutation from '../../GraphQLQueries/mutations/addShopItem';

const shop = shopObj.getShop();

export default function(selectedItems, subCategoryId, viewerId, navigator) {
  const variables = {
    input: {
      items: selectedItems.map(item=>item),
      ShopId: shop[0].id,
      SubCategoryId: subCategoryId
    }
  }
  commitMutation(
    environment,
    {
      mutation,
      variables,
      onCompleted: (res, errors) => {navigator.dismissModal();},
      onError: err => console.log(err),
      updater: (proxyStore) => {
        const createPostField = proxyStore.getRootField('shopItem')
        const newItem = createPostField.getLinkedRecords('edges')
        const viewerProxy = proxyStore.get(viewerId)
        const connection = ConnectionHandler.getConnection(viewerProxy, 'item_shopItems', {ShopId:shop[0].id,SubCategoryId:subCategoryId})
        ConnectionHandler.insertEdgeAfter(connection, newItem)
      }
    }
  )
}
