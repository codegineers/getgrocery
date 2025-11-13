import {
  GraphQLID,
  GraphQLBoolean,
  GraphQLInputObjectType,
  GraphQLString,
} from 'graphql';

const shopInput = new GraphQLInputObjectType({
  name: 'shopInput',
  fields: () => {
    return {
      ShopId: {
        type: GraphQLID
      },
      notificationId: {
        type: GraphQLString
      },
      status: {
        type: GraphQLBoolean
      },
      name: {
        type: GraphQLString
      },
      location: {
        type: GraphQLString
      },
      mobile: {
        type: GraphQLString
      },
      password: {
        type: GraphQLString
      }
    }
  }
});

export default shopInput;
