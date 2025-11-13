const graphql = require('graphql');
const {
  GraphQLObjectType,
  GraphQLID,
  GraphQLInt,
  GraphQLString,
} = graphql;


const User = new GraphQLObjectType({
  name: 'user',
  fields: () => {
    return {
      id: {
        type: GraphQLID
      },
      email: {
        type: GraphQLString
      },
      password: {
        type: GraphQLString
      },
      mobile:{
        type: GraphQLString
      },
      deliveryAddress: {
        type: GraphQLString
      },
      notificationId: {
        type: GraphQLString
      }
    }
  }
});

export default User;
