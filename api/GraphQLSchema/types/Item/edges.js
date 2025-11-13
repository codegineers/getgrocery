const graphql = require('graphql');
const {
  GraphQLObjectType,
  GraphQLInt
} = graphql;

import itemNode from './node';

const Edge = new GraphQLObjectType({
  name: 'itemEdges',
  fields: () => {
    return {
      cursor: {
        type: GraphQLInt
      },
      node: {
        type: itemNode
      }
    }
  }
});

export default Edge;
