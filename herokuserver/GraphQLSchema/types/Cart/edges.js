const graphql = require('graphql');
const {
  GraphQLObjectType,
  GraphQLID,
  GraphQLInt,
  GraphQLString,
} = graphql;

import CartNode from './node';

const CartEdges = new GraphQLObjectType({
  name: 'cartEdges',
  fields: () => {
    return {
      cursor: {type: GraphQLInt},
      status: {type: GraphQLString},
      node: {type: CartNode}
    }
  }
});

export default CartEdges;
