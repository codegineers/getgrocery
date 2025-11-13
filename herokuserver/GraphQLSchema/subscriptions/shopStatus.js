const graphql = require('graphql');
import pubsub from './pubsub';
import {withFilter} from 'graphql-subscriptions';
import fromGlobalToId from '../common/fromGlobalToId';

const {
  GraphQLID
} = graphql;

import ShopEdges from '../types/Shops/edges';

export default {
  type: ShopEdges,
  subscribe: withFilter(() =>
      pubsub.asyncIterator('shopStatus'), (payload, variables) => {
        console.log("variables", variables)
        return payload.shopStatus.node.id == '3';
    }
  ),
}
