import models from '../../../models/index';

import Order from '../../../helpers/order';
import OrderItem from '../../../helpers/orderItem';
const orderHelper = new Order();
const orderItemHelper = new OrderItem();

class CustomerOrderResolver {
  async getCustomerOrders(input) {
    const {UserId} = input;
    const ordersObj = {edges:[]};
    let include = this.getJoinFilters();
    let order = [['id', 'DESC']]
    let orders = await orderHelper.getAll(
      { UserId:UserId,
        status:{$or:['accepted','rejected']},
      },
      include,
      order
    )
    return this.mapArray(orders, ordersObj);
  }

  getJoinFilters() {
    return [
      {
        model: models.Shop,
        attributes: ['location', 'name']
      },
      {
        model: models.Item,
        through: {
          attributes: ['updatedAt']
        }
      }
    ]
  }

  mapArray(orders, ordersObj) {
    orders.map(order=>{
      let updatedAt = order.Items.map(item=>item.OrderItem.dataValues.updatedAt);
      ordersObj.edges.push({
        node: {
          id: order.id,
          orderedAt: updatedAt[0],
          status: order.status,
          reason: order.reason,
          shop: {
            id: order.Shop.dataValues.id,
            name: order.Shop.dataValues.name,
            location: order.Shop.dataValues.location
          }
        }
      });
    });
    return ordersObj;
  }

}

export default CustomerOrderResolver;
