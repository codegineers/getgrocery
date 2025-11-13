import {
  GraphQLObjectType,
  GraphQLSchema,
  GraphQLInt,
  GraphQLString,
  GraphQLBoolean,
  GraphQLID,
  GraphQLList
} from 'graphql';

import itemInput from './inputs/itemInput';

import ItemType from '../types/Item/item';

// import DeleteItemResolver from './resolvers/deleteItem';
// const deleteItemResolver = new DeleteItemResolver();

import ItemResolver from './resolvers/item';
const itemResolver = new ItemResolver();

export const addNewShopItem = {
  name: 'addItem',
  type: ItemType,
  args: {
    input: {type: itemInput}
  },
  async resolve(parent, args) {
    const itemPromise = await itemResolver.addItem(args.input);
    return itemPromise;
  }
}

export const updateShopItem = {
  name: 'updateShopItem',
  type: ItemType,
  args: {
    input: {type: itemInput}
  },
  async resolve(parent, args) {
    const input = args.input;
    const updateItem = await itemResolver.updateItem(input);
    return updateItem;
  }
}

export const deleteShopItem = {
  name: 'deleteShopItem',
  type: ItemType,
  args: {
    input: {type: itemInput},
  },
  async resolve(parent, args) {
    const input = args.input;
    return await itemResolver.deleteItem(input);
  }
}
