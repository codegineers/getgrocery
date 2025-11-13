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

import SubCategory from '../../helpers/subCategory';
const subCategory = new SubCategory();

import SubCategoryType from '../types/subCategory';

export default {
  name: 'subCategory',
  type: new GraphQLList(SubCategoryType),
  args: {
    CategoryId: {type: GraphQLID}
  },
  async resolve(parent, args) {
    const all = await subCategory.getAll(args);
    return all;
  }
}
