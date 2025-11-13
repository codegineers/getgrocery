import models from '../../../models/index';

import Order from '../../../helpers/order';
const orderHelper = new Order();
import fromGlobalToId from '../../common/fromGlobalToId';
import OrderItem from '../../../helpers/orderItem';
const orderItemHelper = new OrderItem();
import logger from '../../../helpers/logger'
const log = new logger();

class ItemResolver {
  async addCartItem(input) {
    log.info("ItemResolver", "addCartItem", input);

    const {item, ShopId, UserId} = input;
    let itemId = fromGlobalToId(item.id);
    let shopId = fromGlobalToId(ShopId);
    let orderFilters = this.getOrderFilters(shopId, UserId);
    let checkOrder = await orderHelper.getOne(orderFilters);
    if(!checkOrder) {
      return await this.createNewOrder(orderFilters, item, itemId, UserId);
    }

    if(checkOrder.status=='accepted' || checkOrder.status=='rejected') {
      return await this.createNewOrder(orderFilters, item, itemId, UserId);
    }

    return await this.addOrderItems(item, itemId, checkOrder, UserId);
  }

  async createNewOrder(orderFilters, item, itemId, UserId) {
    log.info("ItemResolver", "createNewOrder");

    let order = await orderHelper.create(orderFilters);
    return await this.addOrderItems(item, itemId, order, UserId);
  }

  async addOrderItems(item, itemId, order, UserId) {
    log.info("ItemResolver", "addOrderItems");

    let updatedItem = await this.checkItem(item, itemId, order.id);
    const cartObj = {edges:[]};
    if(updatedItem) {
      log.info("ItemResolver", "addOrderItems", "updated");
      return this.mapArray(updatedItem, null, cartObj);
    } else {
      log.info("ItemResolver", "addOrderItems", "created");
      let orderItemFilters = this.getOrderItemFilters(item, itemId, order);
      let orderItem = await orderItemHelper.create(orderItemFilters);
      return this.mapArray(orderItem, null, cartObj);
    }
  }

  async deleteCartItem(input) {
    log.info("ItemResolver", "deleteCartItem");

    const {OrderItemId} = input;
    let orderItemId = fromGlobalToId(OrderItemId);
    await orderItemHelper.delete({id: orderItemId});
    return {deletedId: OrderItemId};
  }

  async deleteCart(input) {
    log.info("ItemResolver", "deleteCart");

    const {UserId} = input;
    let deletedObj = {edges: []};
    let order = await orderHelper.getOne({UserId:UserId, status:"pending"});
    let orderItems = await orderItemHelper.getAll({OrderId: order.id});
    await orderHelper.delete({UserId: UserId, status:"pending"});
    // let deletedIds =  {deletedIds: orderItems.map(orderItem=>orderItem.id)};
    orderItems.map(orderItem=>{
      deletedObj.edges.push({node: {id: orderItem.id}})
    })
    return deletedObj;
  }

  async updateCartItem(input) {
    log.info("ItemResolver", "updateCartItem");

    const {item, OrderItemId} = input;
    const cartObj = {edges:[]};
    let orderItemId = fromGlobalToId(OrderItemId);
    await orderItemHelper.update({id:orderItemId},{quantity:item.quantity});
    return this.mapArray(item, orderItemId, cartObj);
  }

  mapArray(orderItem, orderItemId, cartObj) {
    log.info("ItemResolver", "mapArray");

    cartObj.edges.push({
      node: {
        id: orderItemId ? orderItemId : orderItem.id,
        quantity: orderItem.quantity,
        name: orderItem.name,
        price: orderItem.price
      }
    })
    return cartObj
  }

  getOrderItemFilters(item, itemId, order) {
    log.info("ItemResolver", "getOrderItemFilters");

    return {
      price: item.price,
      ItemId: itemId,
      name: item.name,
      quantity: item.quantity,
      OrderId: order.id,
      quantity: item.quantity
    }
  }

  async checkItem(oldItem, itemId, OrderId) {
    log.info("ItemResolver", "checkItem");

    let items = await models.sequelize.query(
      'SELECT "oi"."id", "oi"."quantity", "oi"."price", "o"."UserId", "oi"."name","oi"."ItemId"'+
	     'FROM "Orders" "o"'+
       'join "OrderItems" "oi" on "o"."id" = "oi"."OrderId" AND "o"."id" in (:orderId)'+
    	 'join "Items" "i" on "oi"."ItemId" = "i"."id" AND "i"."id" in (:itemID)',
      { replacements: {orderId: OrderId, itemID: itemId}, type: models.sequelize.QueryTypes.SELECT }
    )
    if(items[0]) {
      let updatedItem = await orderItemHelper.update(
        {ItemId:items[0].ItemId},
        {quantity:items[0].quantity+oldItem.quantity}
      )
      items[0].quantity = items[0].quantity + oldItem.quantity;
      return items[0];
    }

    return false;
  }

  getFromGlobalToId(args) {
    log.info("ItemResolver", "getFromGlobalToId", args);

    return parseInt(fromGlobalId(args).id);
  }

  getOrderFilters(shopId, UserId) {
    log.info("ItemResolver", "getOrderFilters", {
      shopId: shopId,
      UserId: UserId
    });

    return {
        ShopId: shopId,
        UserId: UserId,
        status: 'pending'
    }
  }

}

export default ItemResolver;
