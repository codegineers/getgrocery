import {
  GraphQLObjectType,
  GraphQLInputObjectType,
  GraphQLInt,
  GraphQLID,
  GraphQLString,
  GraphQLFloat,
  GraphQLList
} from 'graphql';

const ItemsInput = new GraphQLInputObjectType({
  name: 'itemsInput',
  fields: () => {
    return {
      items: {
        type: new GraphQLList(new GraphQLInputObjectType({
          name: 'items',
          fields: () => {
            return {
              id: {type: GraphQLID},
              price: {type: GraphQLInt}
            }
          }
        })
      )
      },
      ShopId: {type: GraphQLID},
      SubCategoryId: {type: GraphQLID}
    }
  }
});

export default ItemsInput;
