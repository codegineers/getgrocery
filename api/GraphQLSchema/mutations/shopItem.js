import {
  GraphQLObjectType,
  GraphQLInputObjectType,
  GraphQLInt,
  GraphQLID,
  GraphQLString,
  GraphQLFloat,
  GraphQLList
} from 'graphql';

import Input from './inputs/itemsInput';
import Item from '../types/Item/item';

import ShopItemResolver from './resolvers/shopItem';
const shopItemResolver = new ShopItemResolver;

import ShopItemQueryResolver from '../queries/resolvers/shopItems';
const shopItemQueryResolver = new ShopItemQueryResolver()

export default {
  name: 'shopItem',
  type: Item,
  args: {
    input: {type: Input}
  },
  async resolve(parent, args) {
    const input = args.input;
    const addedItems = await shopItemResolver.shopItemResolve(input);
    console.log(addedItems);
    console.log("added items")
    let params = {ShopId: input.ShopId, SubCategoryId:input.SubCategoryId,addedItems:addedItems, mutation:true};
    return await shopItemQueryResolver.shopItemResolve(params);

  }
}
