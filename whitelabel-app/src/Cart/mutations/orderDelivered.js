const { commitMutation } = require('react-relay');
import {ConnectionHandler} from 'relay-runtime';

import mutation from '../../GraphQLQueries/mutations/orderDelivered';
import environment from '../../../createRelayEnvironment';

export default function(OrderId) {
  const variables = {
    input: {
      OrderId: OrderId
    }
  }

  commitMutation(
    environment,
    {
      mutation,
      variables,
      onComplete: (res, err) => {
        console.log("order completed");
      },
      onError: error => console.error(error),
    }
  );

}
