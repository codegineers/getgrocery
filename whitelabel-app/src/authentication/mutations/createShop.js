import {QueryRenderer, commitMutation, config} from 'react-relay';
import { ConnectionHandler } from 'relay-runtime'
import environment from '../../../createRelayEnvironment';

import Shop from '../../Realm/queries/shop';
const shop = new Shop();

import mutation from '../../GraphQLQueries/mutations/addShop';

export default async function(inputs, showError, startAppWithTabs) {
  const variables = {
    input: {
      name: inputs.name,
      mobile: inputs.mobile,
      location: inputs.area,
    }
  }
  commitMutation(
    environment,
    {
      mutation,
      variables,
      onCompleted: (res, errors) => {
        if(res.addShop==null) {
          showError('Shop already exists in that area')
          return;
        }
        shop.checkShop(
          res.addShop.id,
          res.addShop.name,
          res.addShop.mobile
        );
        new startAppWithTabs()
      },
      onError: err => console.log(err),
    }
  )
}
