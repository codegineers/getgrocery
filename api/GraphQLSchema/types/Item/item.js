const graphql = require('graphql');
const {
  GraphQLObjectType,
  GraphQLList,
  GraphQLID,
} = graphql;

import {globalIdField} from 'graphql-relay';
import ItemEdges from './edges';
import PageInfo from './pageInfo';

const Item = new GraphQLObjectType({
  name: 'item',
  fields: () => {
    return {
      pageInfo: { type: PageInfo },
      edges: {
        type: new GraphQLList(ItemEdges)
      },
      deletedId: {
        type: GraphQLID
      }
    }
  }
});

export default Item;
