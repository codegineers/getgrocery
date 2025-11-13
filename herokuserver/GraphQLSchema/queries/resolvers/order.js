import models from '../../../models/index';

import Order from '../../../helpers/order';
import OrderItem from '../../../helpers/orderItem';
const orderHelper = new Order();
const orderItemHelper = new OrderItem();
import fromGlobalId from '../../common/fromGlobalToId';

class OrderResolver {
  async getOrders(input) {
    const {ShopId} = input;
    let ordersObj = {edges:[]};
    let shopId = fromGlobalId(ShopId);
    let include = this.getJoinFilters();
    let orderBy = [['updatedAt','DESC']];
    let orders;
    if(input.delivered) {
      orders = await this.getOrderQuery('delivered', include, shopId, orderBy)
    } else {
      orders = await this.getOrderQuery({$in:['confirmed','accepted']}, include, shopId, orderBy)
    }
    let allOrders = this.mapArray(orders, ordersObj);
    return allOrders;
  }

  async getOrderQuery(status, include, shopId, orderBy) {
    return await orderHelper.getAll(
      {
        ShopId:shopId,
        status
      },
      include,
      orderBy
    );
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
          orderedAt: order.updatedAt,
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
