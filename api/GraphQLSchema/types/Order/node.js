const graphql = require('graphql');
const {
  GraphQLObjectType,
  GraphQLID,
  GraphQLInt,
  GraphQLList,
  GraphQLString,
} = graphql;

import UserType from '../user';
import ShopType from '../shop';

const node = new GraphQLObjectType({
  name: 'orderNode',
  fields: () => {
    return {
      id: {type: GraphQLID},
      orderedAt: {type: GraphQLString},
      status: {type: GraphQLString},
      reason: {type: GraphQLString},
      user: {type: UserType},
      shop: {type: ShopType}
    }
  }
});

export default node;
