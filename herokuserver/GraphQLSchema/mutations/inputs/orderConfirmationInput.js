import {
  GraphQLObjectType,
  GraphQLInputObjectType,
  GraphQLInt,
  GraphQLID,
  GraphQLBoolean,
  GraphQLString,
  GraphQLFloat,
  GraphQLList
} from 'graphql';

const OrderConfirmationInput = new GraphQLInputObjectType({
  name: 'orderConfirmationInput',
  fields: () => {
    return {
      OrderId: {type: GraphQLID},
      status: {type: GraphQLString},
      reason: {type: GraphQLString}
    }
  }
});

export default OrderConfirmationInput;
