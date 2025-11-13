const graphql = require('graphql');
const {
  GraphQLObjectType,
  GraphQLID,
  GraphQLInt,
  GraphQLList,
  GraphQLString,
} = graphql;
import {globalIdField} from 'graphql-relay';

import CartEdges from './edges';
import PageInfo from './pageInfo';

const Cart = new GraphQLObjectType({
  name: 'cart',
  fields: () => {
    return {
      pageInfo: { type: PageInfo },
      edges: {
        type: new GraphQLList(CartEdges)
      },
      deletedId: {
        type: GraphQLID
      },
      deletedIds: globalIdField('Order')
    }
  }
});

export default Cart;
