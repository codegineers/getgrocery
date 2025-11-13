const graphql = require('graphql');
const {
  GraphQLObjectType,
  GraphQLSchema,
  GraphQLID,
  GraphQLString,
  GraphQLBoolean,
  GraphQLList
} = graphql;

import Item from '../../helpers/item';
const item = new Item();

import {globalIdField, fromGlobalId} from 'graphql-relay';
import getMappedArray from '../../helpers/mapArrays';

const SubCategory = new GraphQLObjectType({
  name: 'subCategory',
  fields: () => {
    return {
      id: globalIdField('SubCategory'),
      name: {
        type: GraphQLString
      }
    }
  }
});

export default SubCategory;
