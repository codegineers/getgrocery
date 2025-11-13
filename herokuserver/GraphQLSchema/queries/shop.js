import models from '../../models/index';
import {
  GraphQLObjectType,
  GraphQLInt,
  GraphQLString,
  GraphQLList
} from 'graphql';

import Shop from '../types/shop';
import Shops from '../types/Shops/shop';
import getCache from '../common/getCache';

import Authentication from '../mutations/resolvers/authentication';
const auth = new Authentication();

import ShopResolver from './resolvers/shops';
const shopResolver = new ShopResolver();

import ShopHelper from '../../helpers/shop';
const shopHelper = new ShopHelper();

export const shopLogin = {
  name: "checkLogin",
  type: Shop,
  args: {
    name: {type: GraphQLString},
    mobile: {type: GraphQLString}
  },
  async resolve(parentValue, args, req) {
    const shop = await shopHelper.getOne({mobile:args.mobile});
    await req.logIn(shop.dataValues, (err) => {
      return shop
    });
    return req.user;
  }
}

export const shops = {
  name: 'shops',
  type: Shops,
  args: {
    location: {type: GraphQLString},
    first: {type: GraphQLInt}
  },
  async resolve(parentValue, args, { client }) {
    const checkCache = await getCache(client, "shops");
    if(checkCache) {
      return JSON.parse(checkCache);
    }

    const allShops = await shopResolver.shopsResolve(args)
    client.set("shops", JSON.stringify(allShops));
    client.expire("shops", 86400000);
    return allShops;
  }
}
