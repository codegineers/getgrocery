const graphql = require('graphql');
const {
  GraphQLObjectType,
} = graphql;

import categoryNode from './node';

const Edge = new GraphQLObjectType({
  name: 'categoryEdges',
  fields: () => {
    return {
      node: {
        type: categoryNode
      }
    }
  }
});

export default Edge;
