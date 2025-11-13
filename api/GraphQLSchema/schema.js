import {GraphQLSchema} from 'graphql';

import rootType from './rootQuery';
import Mutations from './mutations';
import Subscription from './subscriptions';

// console.log(resolver)
export default new GraphQLSchema({
  query: rootType,
  mutation: Mutations,
  subscription: Subscription
})
