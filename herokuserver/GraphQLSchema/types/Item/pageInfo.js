const graphql = require('graphql');
const {
  GraphQLObjectType,
  GraphQLList,
  GraphQLBoolean,
  GraphQLString
} = graphql;

const pageInfo = new GraphQLObjectType({
  name: 'item_pageInfo',
  fields: () => {
    return {
      hasNextPage: {type: GraphQLBoolean},
      endCursor: {type: GraphQLString}
    }
  }
});

export default pageInfo;
