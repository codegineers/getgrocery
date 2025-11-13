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

import {fromGlobalId} from 'graphql-relay';

import CategoryType from '../types/Category/category';
import Categories from '../../helpers/category';
import getMappedArray from '../../helpers/mapArrays';

const categories = new Categories();

export default {
  name: 'category',
  type: CategoryType,
  args: {
    id: {type: GraphQLID}
  },
  async resolve(parent, args) {
    let categoryObj = {
      edges: []
    };
    const allCategories = await categories.getAll(args);
    getMappedArray(categoryObj, allCategories);
    return categoryObj
  }
}
