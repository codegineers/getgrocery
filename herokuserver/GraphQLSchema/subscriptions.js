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
import shopStatus from './subscriptions/shopStatus';

const Subscription = new GraphQLObjectType({
  name: 'subscription',
  fields: () => {
    return {
      customerOrder,
      shopStatus,
      orderConfirmed
    }
  }
});

export default Subscription;
