import {GraphQLSchema} from 'graphql';

import rootType from './rootQuery';
import Mutations from './mutations';
import Subscription from './subscriptions';

export default new GraphQLSchema({
  query: rootType,
  mutation: Mutations,
  subscription: Subscription
})
