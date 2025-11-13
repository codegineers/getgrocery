import {QueryRenderer, commitMutation, config} from 'react-relay';
import environment from '../../../createRelayEnvironment';
import { ConnectionHandler } from 'relay-runtime';

import User from '../../Realm/queries/user';
const user = new User();

import mutation from '../../GraphQLQueries/mutations/updateCartItem';

export default function(item, newQuantity) {
  const variables = {
    input: {
      item: {quantity: newQuantity, name:item.name, price:item.price},
      OrderItemId: item.id
    }
  }

  commitMutation(
    environment,
    {
      mutation,
      variables,
      onCompleted: (res, errors) => {
        if(item.quantity<newQuantity) {
          let more = newQuantity-item.quantity;
          user.increaseTotal(more*item.price);
        } else {
          let left = item.quantity-newQuantity;
          user.decreaseTotal(left*item.price);
        }
      }
    }
  )
}
