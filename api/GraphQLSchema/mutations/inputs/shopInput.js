import {
  GraphQLInputObjectType,
  GraphQLString,
} from 'graphql';

const shopInput = new GraphQLInputObjectType({
  name: 'shopInput',
  fields: () => {
    return {
      name: {
        type: GraphQLString
      },
      location: {
        type: GraphQLString
      },
      mobile: {
        type: GraphQLString
      }
    }
  }
});

export default shopInput;
