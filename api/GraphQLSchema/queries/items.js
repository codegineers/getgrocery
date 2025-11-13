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

import ItemType from '../types/Item/item';

import ItemResolver from './resolvers/items';
const itemResolver = new ItemResolver();

export default {
  name: 'item',
  type: ItemType,
  args: {
    SubCategoryId: {type: GraphQLID},
    ItemIds: {type: new GraphQLList(GraphQLID)}
  },
  async resolve(parent, args) {
    return await itemResolver.itemsResolve(args)
  }
}
