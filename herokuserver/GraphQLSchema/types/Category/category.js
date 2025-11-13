const graphql = require('graphql');
const {
  GraphQLObjectType,
  GraphQLSchema,
  GraphQLID,
  GraphQLString,
  GraphQLBoolean,
  GraphQLList
} = graphql;

import categoryEdges from './edges';

const Category = new GraphQLObjectType({
  name: 'category',
  fields: () => {
    return {
      edges: {
        type: new GraphQLList(categoryEdges)
      }
    }
  }
});

export default Category;
