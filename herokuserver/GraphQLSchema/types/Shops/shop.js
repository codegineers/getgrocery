const graphql = require('graphql');
const {
  GraphQLObjectType,
  GraphQLID,
  GraphQLInt,
  GraphQLList,
  GraphQLString,
} = graphql;

import PageInfo from '../Cart/pageInfo';
import ShopEdges from './edges';

const Shop = new GraphQLObjectType({
  name: 'shops',
  fields: () => {
    return {
      pageInfo: {type: PageInfo},
      edges: {type: new GraphQLList(ShopEdges)}
    }
  }
});

export default Shop;
