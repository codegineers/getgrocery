import {
  GraphQLObjectType,
  GraphQLSchema,
  GraphQLInt,
  GraphQLString,
  GraphQLBoolean,
  GraphQLList
} from 'graphql';

import shopInput from './inputs/shopInput';
import Shop from '../types/shop';

import Authentication from './resolvers/authentication';
const auth = new Authentication();

export const addShop = {
  name: 'addShop',
  type: Shop,
  args: {
    input: {type: shopInput}
  },
  resolve(parent, args, req) {
    const input = args.input;
    return auth.create(input, req);
  }
}

export const shopLogin = {
  name: 'shopLogin',
  type: Shop,
  args: {
    input: {type: shopInput}
  },
  resolve(parent, args, req) {
    const input = args.input;
    return auth.login(input, req);
  }
}

export const shopLogout = {
  name: "shopLogout",
  type: Shop,
  resolve(parentValue, args, req) {
    const { user  } = req;
    req.logout()
    return user
  }
}
