import {
  GraphQLObjectType,
  GraphQLInt,
  GraphQLID,
  GraphQLString,
  GraphQLBoolean,
} from 'graphql';

import shopInput from './inputs/shopInput';
import Shop from '../types/shop';

import Authentication from './resolvers/authentication';
const auth = new Authentication();

import logger from '../../helpers/logger'
const log = new logger();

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
  async resolve(parent, args, req) {
    const input = args.input;
    await auth.addNotificationId(input);
    return auth.login(input, req.req);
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

export const shopStatus = {
  name: "shopStatus",
  type: Shop,
  args: {
    input: {type:shopInput}
  },
  async resolve(parentValue, args) {
    let status = await auth.changeStatus(args.input);
    return status;
  }
}
