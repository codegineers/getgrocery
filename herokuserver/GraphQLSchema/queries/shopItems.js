const graphql = require('graphql');
const {
  GraphQLObjectType,
  GraphQLSchema,
  GraphQLInt,
  GraphQLID,
  GraphQLString,
  GraphQLBoolean,
  GraphQLList
} = graphql;

import ShopItemResolver from './resolvers/shopItems';
const shopItemResolver = new ShopItemResolver();

import ItemType from '../types/Item/item';

export default {
  name: 'shopItems',
  type: ItemType,
  args: {
    ShopId: {type: GraphQLID},
    SubCategoryId: {type: GraphQLID},
    first: {type:GraphQLInt},
    after: {type:GraphQLInt}
  },
  async resolve(parent, args) {
    return await shopItemResolver.shopItemResolve(args)
  }
}
