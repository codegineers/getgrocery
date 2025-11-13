import {
  GraphQLObjectType,
  GraphQLInputObjectType,
  GraphQLID,
  GraphQLString,
} from 'graphql';

const RequestOrderInput = new GraphQLInputObjectType({
  name: 'requestOrderInput',
  fields: () => {
    return {
      OrderItemId: {type: GraphQLID},
      deliveryAddress: {type: GraphQLString},
      UserId: {type: GraphQLID},
      mobile: {type: GraphQLString}
    }
  }
});

export default RequestOrderInput;
