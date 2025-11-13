const models = require('../models/index');
const graphql = require('graphql');
const {
  GraphQLObjectType,
  GraphQLSchema,
  GraphQLInt,
  GraphQLString,
  GraphQLBoolean,
  GraphQLList
} = graphql;

import viewer from './viewer';

const RootQuery = new GraphQLObjectType({
  name: 'query',
  fields: () => {
    return {
      viewer: {
        type: viewer,
        resolve(Viewer, args) {
          return {viewer: Viewer}
        }
      }
    }
  }
});

export default RootQuery;
