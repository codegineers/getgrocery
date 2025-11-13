const graphql = require('graphql');
const {
  GraphQLObjectType,
  GraphQLID,
  GraphQLInt,
  GraphQLList,
  GraphQLString,
  GraphQLBoolean
} = graphql;
import {globalIdField} from 'graphql-relay';

const node = new GraphQLObjectType({
  name: 'shopNode',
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
      }
    }
  }
});

export default node;
