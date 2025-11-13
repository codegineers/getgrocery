const graphql = require('graphql');
const {
  GraphQLObjectType,
  GraphQLID,
  GraphQLInt,
  GraphQLString,
  GraphQLBoolean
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
      },
      minOrder:{
        type: GraphQLInt
      },
      deliveryTime:{
        type: GraphQLString
      },
      status:{
        type: GraphQLBoolean
      },
      image: {
        type: GraphQLString
      },
      notificationId: {
        type: GraphQLString
      }
    }
  }
});

export default Shop;
