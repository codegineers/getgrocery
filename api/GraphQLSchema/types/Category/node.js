const graphql = require('graphql');
const {
  GraphQLObjectType,
  GraphQLID,
  GraphQLList,
  GraphQLString
} = graphql;

const Node = new GraphQLObjectType({
  name: 'categoryNode',
  fields: () => {
    return {
      id: {
        type: GraphQLID
      },
      name: {
        type: GraphQLString
      },
      image: {
        type: GraphQLString
      }
    }
  }
});

export default Node;
