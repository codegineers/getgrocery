import models from '../../models/index';
import {
  GraphQLObjectType,
  GraphQLInt,
  GraphQLID,
  GraphQLString,
  GraphQLList
} from 'graphql';

import Cart from '../types/Cart/cart';

import CartResolver from './resolvers/cart';
const cart = new CartResolver();

export default {
  name: "carts",
  type: Cart,
  args: {
    UserId: { type: GraphQLID },
    status: { type: new GraphQLList(GraphQLString)  },
    OrderId: {type: GraphQLID},
    first: {  type: GraphQLInt  }
  },
  async resolve(parentValue, args, req) {
    const allCart = await cart.cartResolver(args);
    return allCart;
  }
}
