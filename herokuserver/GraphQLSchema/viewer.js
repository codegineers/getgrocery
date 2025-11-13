const models = require('../models/index');
const graphql = require('graphql');
const {
  GraphQLObjectType,
  GraphQLSchema,
  GraphQLInt,
  GraphQLString,
  GraphQLBoolean,
  GraphQLList
} = graphql;

import {globalIdField} from 'graphql-relay';

// import rootID from './queries/rootID';
import userLogin from './queries/user';
import {shopLogin, shops} from './queries/shop';
import categories from './queries/categories';
import subCategories from './queries/subCategories';
import shopItems from './queries/shopItems';
import items from './queries/items';
import carts from './queries/cart';
import orders from './queries/orders';
import searchItems from './queries/search';

const Viewer = new GraphQLObjectType({
  name: 'viewer',
  fields: () => {
    return {
      id: globalIdField('Viewer'),
      userLogin,
      shopLogin,
      shops,
      categories,
      subCategories,
      items,
      shopItems,
      carts,
      orders,
      searchItems
    }
  }
});

export default Viewer;
