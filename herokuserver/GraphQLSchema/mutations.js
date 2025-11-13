import models from '../models/index';
import {
  GraphQLObjectType,
  GraphQLSchema,
  GraphQLInt,
  GraphQLString,
  GraphQLBoolean,
  GraphQLList
} from 'graphql';

import {addShop, shopLogin, shopLogout, shopStatus} from './mutations/shop';
import {addNewShopItem, updateShopItem, deleteShopItem} from './mutations/item';
import shopItem from './mutations/shopItem';
import { createUser, userLogin, userLogout, createDemoUser, setNotificationId } from './mutations/user';
import {addCartItem, requestOrder, orderConfirmation, orderDelivered, updateCartItem, deleteCartItem, deleteCart} from './mutations/cart';

const Mutations = new GraphQLObjectType({
  name: 'mutations',
  fields: () => {
    return {
      addShop,
      shopLogin,
      shopLogout,
      shopStatus,
      addNewShopItem,
      updateShopItem,
      deleteShopItem,
      shopItem,
      createUser,
      createDemoUser,
      userLogin,
      setNotificationId,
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
