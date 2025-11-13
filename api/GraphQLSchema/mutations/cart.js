import {
  GraphQLObjectType,
  GraphQLSchema,
  GraphQLInt,
  GraphQLString,
  GraphQLBoolean,
  GraphQLID,
  GraphQLList
} from 'graphql';

import CartType from '../types/Cart/cart';
import OrderType from '../types/Order/order';
import CartInput from './inputs/cartInput';
import RequestOrderInput from './inputs/requestOrderInput';
import OrderConfirmationInput from './inputs/orderConfirmationInput';

import CartResolver from './resolvers/cart';
const cartResolver = new CartResolver();

import OrderResolver from './resolvers/order';
const order = new OrderResolver();

export const addCartItem = {
  name: 'addCart',
  type: CartType,
  args: {
    input: {type: CartInput}
  },
  async resolve(parent, args) {
    const cartPromise = await cartResolver.addCartItem(args.input);
    return cartPromise;
  }
}

export const requestOrder = {
  name: 'requestOrder',
  type: CartType,
  args: {
    input: {type: RequestOrderInput}
  },
  async resolve(parent, args) {
    const input = args.input;
    const confirmOrders = await order.requestOrder(input);
    return confirmOrders;
  }
}

export const orderConfirmation = {
  name: 'orderConfirmation',
  type: OrderType,
  args: {
    input: {type: OrderConfirmationInput}
  },
  async resolve(parent, args) {
    const input = args.input;
    return await order.confirmOrder(input);
  }
}

export const orderDelivered = {
  name: 'orderDelivered',
  type: OrderType,
  args: {
    input: {type: OrderConfirmationInput}
  },
  async resolve(parent, args) {
    const input = args.input;
    return await order.orderDelivered(input);
  }
}

export const updateCartItem = {
  name: 'updateCart',
  type: CartType,
  args: {
    input: {type: CartInput}
  },
  async resolve(parent, args) {
    const input = args.input;
    let updateCartItem = await cartResolver.updateCartItem(input);
    return updateCartItem;
  }
}

export const deleteCartItem = {
  name: 'deleteCartItem',
  type: CartType,
  args: {
    input: {type: CartInput},
  },
  async resolve(parent, args) {
    const input = args.input;
    return await cartResolver.deleteCartItem(input);
  }
}

export const deleteCart = {
  name: 'deleteCart',
  type: CartType,
  args: {
    input: {type: CartInput}
  },
  async resolve(parent, args) {
    const input = args.input;
    return await cartResolver.deleteCart(input);
  }
}
