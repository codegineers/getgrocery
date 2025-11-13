import {
  GraphQLInputObjectType,
  GraphQLString,
  GraphQLID
} from 'graphql';

const userInput = new GraphQLInputObjectType({
  name: 'userInput',
  fields: () => {
    return {
      UserId: {
        type: GraphQLID
      },
      email: {
        type: GraphQLString
      },
      mobile: {
        type: GraphQLString
      },
      password: {
        type: GraphQLString
      },
      notificationId: {
        type: GraphQLString
      }
    }
  }
});

export default userInput;
