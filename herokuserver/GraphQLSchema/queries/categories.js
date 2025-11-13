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
import getCache from '../common/getCache';

const categories = new Categories();

export default {
  name: 'category',
  type: CategoryType,
  args: {
    id: {type: GraphQLID}
  },
  async resolve(parent, args, { client }) {
    const checkCache = await getCache(client, "categories");
    if(checkCache) {
      return JSON.parse(checkCache);
    }

    let categoryObj = {
      edges: []
    };
    const allCategories = await categories.getAll(args,[],['name']);
    getMappedArray(categoryObj, allCategories);
    client.set("categories", JSON.stringify(categoryObj));
    client.expire("categories", 86400000);
    return categoryObj;
  }
}
