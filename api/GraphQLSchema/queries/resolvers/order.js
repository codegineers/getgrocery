import models from '../../../models/index';

import Order from '../../../helpers/order';
import OrderItem from '../../../helpers/orderItem';
const orderHelper = new Order();
const orderItemHelper = new OrderItem();
import fromGlobalId from '../../common/fromGlobalToId';

class OrderResolver {
  async getOrders(input) {
    const {ShopId} = input;
    const ordersObj = {edges:[]};
    let shopId = fromGlobalId(ShopId);
    let include = this.getJoinFilters();
    let orderBy = [['updatedAt','DESC']];
    let orders = await orderHelper.getAll(
      {
        ShopId:shopId,
        status:{$in:['confirmed','accepted','delivered']}
      },
      include,
      orderBy
    );
    return this.mapArray(orders, ordersObj);
  }

  getJoinFilters() {
    return [
      {
        model: models.User,
        attributes: ['id', 'mobile']
      }
    ]
  }

  mapArray(orders, ordersObj) {
    orders.map(order=>{
      ordersObj.edges.push({
        node: {
          id: order.id,
          status: order.status,
          orderedAt: order.updatedAt[0],
          user: {
            id: order.User.dataValues.id,
            mobile: order.User.dataValues.mobile,
            deliveryAddress: order.deliveryAddress
          }
        }
      });
    });
    return ordersObj;
  }

}

export default OrderResolver;
