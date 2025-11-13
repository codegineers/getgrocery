import {
  GraphQLObjectType,
  GraphQLSchema,
  GraphQLInt,
  GraphQLString,
  GraphQLBoolean,
  GraphQLList
} from 'graphql';

import orderConfirmed from './subscriptions/orderConfirm';
import customerOrder from './subscriptions/customerOrder';

const Subscription = new GraphQLObjectType({
  name: 'subscription',
  fields: () => {
    return {
      orderConfirmed,
      customerOrder
    }
  }
});

export default Subscription;

// export const subscriptions = {
//   orderConfirmed
// }
