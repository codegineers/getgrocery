const graphql = require('graphql');
const {
  GraphQLObjectType,
  GraphQLID,
  GraphQLInt,
  GraphQLString,
} = graphql;

import {globalIdField} from 'graphql-relay';

const CartNode = new GraphQLObjectType({
  name: 'cartNode',
  fields: () => {
    return {
      id: globalIdField('Order'),
      name: {
        type: GraphQLString
      },
      price: {
        type: GraphQLInt
      },
      quantity: {
        type: GraphQLInt
      },
      message: {
        type: GraphQLString
      }
    }
  }
});

export default CartNode;
