const graphql = require('graphql');
import models from '../../models/index';
import _ from 'underscore';
const {
  GraphQLObjectType,
  GraphQLSchema,
  GraphQLInt,
  GraphQLID,
  GraphQLString,
  GraphQLBoolean,
  GraphQLList
} = graphql;

import getFromGlobalId from '../common/fromGlobalToId';
import SubCategoryType from '../types/subCategory';
import {SubCategoryQuery} from './resolvers/subCategory';

export default {
  name: 'subCategory',
  type: new GraphQLList(SubCategoryType),
  args: {
    CategoryId: {type: GraphQLID}
  },
  async resolve(parent, args) {
    let subCategoryArray = [];
    const all = await SubCategoryQuery(args.CategoryId);
    return all
  }
}
