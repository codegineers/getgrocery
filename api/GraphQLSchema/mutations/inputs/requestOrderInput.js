import {
  GraphQLObjectType,
  GraphQLInputObjectType,
  GraphQLInt,
  GraphQLID,
  GraphQLString,
  GraphQLFloat,
  GraphQLList
} from 'graphql';

const RequestOrderInput = new GraphQLInputObjectType({
  name: 'requestOrderInput',
  fields: () => {
    return {
      OrderItemId: {type: GraphQLID},
      deliveryAddress: {type: GraphQLString}
    }
  }
});

export default RequestOrderInput;
