const { commitMutation } = require('react-relay');
import {ConnectionHandler} from 'relay-runtime';

import mutation from '../../GraphQLQueries/mutations/orderConfirmation';
import environment from '../../../createRelayEnvironment';

export default function(OrderId, status, reason) {
  const variables = {
    input: {
      OrderId: OrderId,
      status:status,
      reason:reason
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
