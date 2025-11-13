const graphql = require('graphql');
import pubsub from './pubsub';
import {withFilter} from 'graphql-subscriptions';

const {
  GraphQLID
} = graphql;

import OrderEdges from '../types/Order/edges';

export default {
  type: OrderEdges,
  args: {
     UserId: {type: GraphQLID},
  },
  subscribe: withFilter(() =>
      pubsub.asyncIterator('customerOrder'), (payload, variables) => {
        return payload.customerOrder.node.UserId == variables.UserId;
    }
  ),
}
