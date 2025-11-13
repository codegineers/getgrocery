const graphql = require('graphql');
import pubsub from './pubsub';
import {withFilter} from 'graphql-subscriptions';
import fromGlobalToId from '../common/fromGlobalToId';

const {
  GraphQLID
} = graphql;

import OrderEdges from '../types/Order/edges';

export default {
  type: OrderEdges,
  args: {
     ShopId: {type: GraphQLID},
  },
  subscribe: withFilter(() =>
      pubsub.asyncIterator('orderConfirmed'), (payload, variables) => {
        console.log("variables", variables)
        return payload.orderConfirmed.node.ShopId == fromGlobalToId(variables.ShopId);
    }
  ),
}
