const graphql = require('graphql');
const {
  GraphQLObjectType,
  GraphQLID,
  GraphQLInt,
  GraphQLList,
  GraphQLString,
} = graphql;

import PageInfo from '../Cart/pageInfo';
import OrderEdges from './edges';

const Order = new GraphQLObjectType({
  name: 'order',
  fields: () => {
    return {
      pageInfo: {type: PageInfo},
      edges: {type: new GraphQLList(OrderEdges)}
    }
  }
});

export default Order;
