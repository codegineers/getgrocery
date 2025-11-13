const graphql = require('graphql');
const {
  GraphQLObjectType,
  GraphQLSchema,
  GraphQLInt,
  GraphQLString,
  GraphQLBoolean,
  GraphQLList
} = graphql;

import {globalIdField, fromGlobalId} from 'graphql-relay';

const Node = new GraphQLObjectType({
  name: 'itemNode',
  fields: () => {
    return {
      id: globalIdField('Item'),
      subCategoryId: {
        type: GraphQLInt
      },
      name: {
        type: GraphQLString
      },
      price: {
        type: GraphQLInt
      }
    }
  }
});

export default Node;
