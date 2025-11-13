import models from '../../models/index';
import {
  GraphQLObjectType,
  GraphQLInt,
  GraphQLID,
  GraphQLString,
  GraphQLList,
  GraphQLBoolean
} from 'graphql';

import Order from '../types/Order/order';

import CustomerOrderResolver from './resolvers/customerOrders';
import OrderResolver from './resolvers/order';
const order = new OrderResolver();
const customerOrder = new CustomerOrderResolver();

export default {
  name: "orders",
  type: Order,
  args: {
    ShopId: {
      type: GraphQLID
    },
    UserId: {
      type:GraphQLID
    },
    first: {type: GraphQLInt},
    delivered: {type: GraphQLBoolean}
  },
  async resolve(parentValue, args, req) {
    let allOrders;
    if(args.ShopId) {
      allOrders = await order.getOrders(args);
    } else {
      allOrders = await customerOrder.getCustomerOrders(args);
    }
    return allOrders;
  }
}
