import {
  GraphQLObjectType,
  GraphQLInputObjectType,
  GraphQLInt,
  GraphQLID,
  GraphQLString,
  GraphQLList
} from 'graphql';

const ItemInput = new GraphQLInputObjectType({
  name: 'itemInput',
  fields: () => {
    return {
      item: {
        type: new GraphQLInputObjectType({
          name: 'shopInputItem',
          fields: () => {
            return {
              id: {type: GraphQLID},
              name: {type: GraphQLString},
              price: {type: GraphQLInt}
            }
          }
        })
      },
      ShopId: {type: GraphQLID},
      SubCategoryId: {type: GraphQLID}
    }
  }
});

export default ItemInput;
