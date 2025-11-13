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
      let orderItems = await models.sequelize.query(`
      SELECT oi.id, oi."name", oi."price", oi."quantity", si."barCode"
      FROM "OrderItems" oi JOIN "Orders" o ON oi."OrderId" = o.id
      JOIN "Items" i ON oi."ItemId" = i.id
      JOIN "ShopItems" si ON i.id = si."ItemId"
      AND o.id IN (:OrderId)`
      ,{replacements: {OrderId:order.id}, type: models.sequelize.QueryTypes.SELECT})

      return this.mapArray(order,orderItems,cartObj);
    }
    return {edges:[]};
  }

  getOrderFilters(args) {
    let orderFilters = {
      UserId: parseInt(args.UserId),
      status:args.status,
    }
    args.OrderId ? orderFilters.id = fromGlobalToId(args.OrderId) : null;
    return orderFilters;
  }

  mapArray(order,orderItems, cartObj) {
    orderItems.map(orderItem=>{
      cartObj.edges.push({
        node: {
          id: orderItem.id,
          name: orderItem.name,
          quantity: orderItem.quantity,
          price: orderItem.price,
          barCode: orderItem.barCode
        }
      })
    });
    return cartObj;
  }

}

export default CartResolver;
