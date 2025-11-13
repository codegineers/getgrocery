import {
  GraphQLObjectType,
  GraphQLInputObjectType,
  GraphQLInt,
  GraphQLID,
  GraphQLString,
  GraphQLFloat,
  GraphQLList
} from 'graphql';

const CartInput = new GraphQLInputObjectType({
  name: 'cartInput',
  fields: () => {
    return {
      item: {
        type: new GraphQLInputObjectType({
          name: 'cartItem',
          fields: () => {
            return {
              id: {type: GraphQLID},
              name: {type: GraphQLString},
              price: {type: GraphQLInt},
              quantity: {type: GraphQLInt}
            }
          }
        })
      },
      OrderItemId: {type: GraphQLID},
      ShopId: {type: GraphQLID},
      UserId: {type: GraphQLID}
    }
  }
});

export default CartInput;
