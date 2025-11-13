const graphql = require('graphql');
const {
  GraphQLObjectType,
  GraphQLID,
  GraphQLInt,
  GraphQLString,
} = graphql;

import {globalIdField} from 'graphql-relay';


const Shop = new GraphQLObjectType({
  name: 'shop',
  fields: () => {
    return {
      id: globalIdField('Shop'),
      name: {
        type: GraphQLString
      },
      location: {
        type: GraphQLString
      },
      ratings: {
        type: GraphQLInt
      },
      mobile:{
        type: GraphQLString
      }
    }
  }
});

export default Shop;
