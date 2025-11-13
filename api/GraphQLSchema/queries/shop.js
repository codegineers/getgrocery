import models from '../../models/index';
import {
  GraphQLObjectType,
  GraphQLInt,
  GraphQLString,
  GraphQLList
} from 'graphql';

import Shop from '../types/shop';

import Authentication from '../mutations/resolvers/authentication';
const auth = new Authentication();

import ShopResolver from './resolvers/shops';
const shopResolver = new ShopResolver();

export const shopLogin = {
  name: "checkLogin",
  type: Shop,
  args: {
    name: {type: GraphQLString},
    mobile: {type: GraphQLString},
    location: {type: GraphQLString}
  },
  resolve(parentValue, args, req) {
    const shopLogin = auth.login(args, req)
    return shopLogin
  }
}

export const shops = {
  name: 'shops',
  type: new GraphQLList(Shop),
  args: {
    location: {type: GraphQLString}
  },
  async resolve(parentValue, args) {
    return await shopResolver.shopsResolve(args)
  }
}
