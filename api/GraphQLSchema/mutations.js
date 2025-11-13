import models from '../models/index';
import {
  GraphQLObjectType,
  GraphQLSchema,
  GraphQLInt,
  GraphQLString,
  GraphQLBoolean,
  GraphQLList
} from 'graphql';

import {addShop, shopLogin, shopLogout} from './mutations/shop';
import {addNewShopItem, updateShopItem, deleteShopItem} from './mutations/item';
import shopItem from './mutations/shopItem';
import {createUser, userLogin, userLogout} from './mutations/user';
import {addCartItem, requestOrder, orderConfirmation, orderDelivered, updateCartItem, deleteCartItem, deleteCart} from './mutations/cart';

const Mutations = new GraphQLObjectType({
  name: 'mutations',
  fields: () => {
    return {
      addShop,
      shopLogin,
      shopLogout,
      addNewShopItem,
      updateShopItem,
      deleteShopItem,
      shopItem,
      createUser,
      userLogin,
      userLogout,
      addCartItem,
      requestOrder,
      orderConfirmation,
      orderDelivered,
      updateCartItem,
      deleteCartItem,
      deleteCart
    }
  }
});

export default Mutations;
