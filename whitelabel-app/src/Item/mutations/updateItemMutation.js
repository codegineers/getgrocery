import {QueryRenderer, commitMutation, config} from 'react-relay';
import { ConnectionHandler } from 'relay-runtime'
import environment from '../../../createRelayEnvironment';

import Shop from '../../Realm/queries/shop';
const shopObj = new Shop();

import mutation from '../../GraphQLQueries/mutations/updateShopItem';

const shop = shopObj.getShop();

export default function(item, price, viewerId, subCategoryId, navigator) {
  const variables = {
    input: {
      item: {
        id: item.id,
        name: item.name,
        price: price
      },
      ShopId: shop[0].id
    }
  }
  commitMutation(
    environment,
    {
      mutation,
      variables,
      onCompleted: (res, errors) => {navigator.dismissModal({})},
      onError: err => console.log(err)
    }
  )
}
