import models from '../../../models/index';

import Order from '../../../helpers/order';
import OrderItem from '../../../helpers/orderItem';
const orderHelper = new Order();
const orderItemHelper = new OrderItem();
import fromGlobalToId from '../../common/fromGlobalToId';

class CartResolver {
  async cartResolver(args) {
    const cartObj = {edges:[]};
    let orderFilters = this.getOrderFilters(args);
    let SortBy = [['id', 'Desc']];
    let order = await orderHelper.getOne(orderFilters, SortBy);
    if(order) {
      let orderItems = await orderItemHelper.getAll({OrderId:order.id});
      return this.mapArray(order,orderItems, cartObj);
    }

    return {edges:[]};
  }

  getOrderFilters(args) {
    let orderFilters = {
      UserId: parseInt(args.UserId),
      status:args.status,
    }
    args.OrderId ? orderFilters.id = args.OrderId : null;
    return orderFilters;
  }

  mapArray(order,orderItems, cartObj) {
    orderItems.map(orderItem=>{
      cartObj.edges.push({
        node: {
          id: orderItem.id,
          name: orderItem.name,
          quantity: orderItem.quantity,
          price: orderItem.price
        }
      })
    });
    return cartObj;
  }

}

export default CartResolver;
