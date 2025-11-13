import models from '../../../models/index';
import {fromGlobalId} from 'graphql-relay';

import getJoinFilters from '../../common/getJoinFilters';
import Order from '../../../helpers/order';
const orderHelper = new Order();

import OrderItem from '../../../helpers/orderItem';
const orderItemHelper = new OrderItem();

class SubscriptionResolver {
  async orderConfirmed(ShopId) {
    let shopId = this.getFromGlobalToId(ShopId);
    let SortBy = [['id', 'DESC']];
    let include = getJoinFilters();
    let order = await orderHelper.getOne(
      { ShopId:shopId, status:'confirmed' },
      SortBy,
      include
    );
    return this.mapArray(order);
  }

  mapArray(order, ShopId) {
    console.log(order.id)
    return {
      node: {
        id: order.id,
        user: order.User.dataValues
      }
    }
  }

  getJoinFilters() {
    return [
      {
        model: models.User,
        attributes: ['mobile']
      }
    ]
  }

  getFromGlobalToId(args) {
    return parseInt(fromGlobalId(args).id);
  }

}

export default SubscriptionResolver;
