const graphql = require('graphql');
const {
  GraphQLObjectType,
  GraphQLID,
  GraphQLInt,
  GraphQLList,
  GraphQLString,
} = graphql;

import Node from './node';

const edges = new GraphQLObjectType({
  name: 'orderEdges',
  fields: () => {
    return {
      cursor: {type: GraphQLInt},
      node: {
        type: Node
      }
    }
  }
});

export default edges;
