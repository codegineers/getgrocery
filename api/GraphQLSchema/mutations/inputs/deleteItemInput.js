import {
  GraphQLInputObjectType,
  GraphQLID,
  GraphQLInt
} from 'graphql';

const DeleteItemInput = new GraphQLInputObjectType({
  name: 'deleteItemInput',
  fields: () => {
    return {
      ShopId: {type: GraphQLID},
      ItemId: {type: GraphQLID}
    }
  }
});

export default DeleteItemInput;
