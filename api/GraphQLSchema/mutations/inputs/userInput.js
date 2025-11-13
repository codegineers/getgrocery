import {
  GraphQLInputObjectType,
  GraphQLString,
} from 'graphql';

const userInput = new GraphQLInputObjectType({
  name: 'userInput',
  fields: () => {
    return {
      email: {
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

export default userInput;
