import models from '../../../models/index';

import pubsub from '../../subscriptions/pubsub';
import getJoinFilters from '../../common/getJoinFilters';
import fromGlobalToId from '../../common/fromGlobalToId';

import Order from '../../../helpers/order';
const orderHelper = new Order();

import OrderItem from '../../../helpers/orderItem';
const orderItemHelper = new OrderItem();

class OrderResolver {
  async requestOrder(input) {
    const {OrderItemId, deliveryAddress} = input;
    const cartObj = {edges:[]};
    let orderItemId = fromGlobalToId(OrderItemId);
    let orderItem = await orderItemHelper.getOne({id:orderItemId});
    await orderHelper.update(
      {id: orderItem.OrderId},
      {status:'confirmed',deliveryAddress:deliveryAddress}
    )
    let statusFilter = {  $or: ['confirmed']  };
    let userAttributes = ['mobile'];
    let order = await this.getOrder(
      orderItem.OrderId,
      statusFilter,
      'User',
      userAttributes
    );
    this.publishPayload(order);
  }

  async confirmOrder(input) {
    const {OrderId, status, reason} = input;
    const cartObj = {edges:[]};
    await orderHelper.update(
      {id:OrderId},
      {status:status,reason:reason}
    )
    let statusFilter = {  $or: ['accepted', 'rejected'] };
    let shopAttributes = ['location', 'name'];
    let order = await this.getOrder(OrderId,statusFilter,'Shop',shopAttributes);
    await this.publishCustomerOrder(order);
    let user = await models.User.findOne({where:{id:order.UserId}});
    return this.mapArray(cartObj, order, user);
  }

  async orderDelivered(input) {
    const {OrderId} = input;
    const cartObj = {edges:[]};
    await orderHelper.update(
      {id:OrderId},
      {status: "delivered"}
    )
    let statusFilter = {$in: ["delivered"]};
    let order = await this.getOrder(OrderId,statusFilter, 'User', ['mobile']);
    let orderForCustomer = await this.getOrder(OrderId,statusFilter, 'Shop', ['name','location']);
    await this.publishCustomerOrder(orderForCustomer);
    return this.mapArray(cartObj, order, order.User);
  }

  async getOrder(OrderId, status, model, attributes) {
    let include = getJoinFilters(model, attributes);
    let SortBy = [['id', 'DESC']];
    let order = await orderHelper.getOne(
      { id: OrderId, status:status  },
      SortBy,
      include
    );
    return order;
  }

  publishPayload(order) {
    let updatedAt = order.Items.map(item=>item.OrderItem.dataValues.updatedAt);
    const payload = {
      orderConfirmed: {
        node: {
          id: order.id,
          status: order.status,
          orderedAt: updatedAt[0],
          ShopId: order.ShopId,
          user: {
            id: order.UserId,
            mobile: order.User.dataValues.mobile,
            deliveryAddress: order.deliveryAddress
          }
        }
      }
    }
    pubsub.publish('orderConfirmed', payload);
  }

  async publishCustomerOrder(order) {
    let updatedAt = order.Items.map(item=>item.OrderItem.dataValues.updatedAt);
    let payload = {
      customerOrder: {
        node: {
          id: order.id,
          orderedAt: updatedAt[0],
          status: order.status,
          reason: order.reason,
          UserId: order.UserId,
          shop: {
            id: order.ShopId,
            name: order.Shop.dataValues.name,
            location: order.Shop.dataValues.location
          }
        }
      }
    }
    await pubsub.publish('customerOrder', payload);
  }

  mapArray(cartObj, order, user) {
    console.log(user)
    cartObj.edges.push({
      node: {
        id: order.id,
        status: order.status,
        orderedAt: order.updatedAt[0],
        ShopId: order.ShopId,
        user: {
          id: order.UserId,
          mobile: user.dataValues.mobile,
          deliveryAddress: order.deliveryAddress
        }
      }
    });
    return cartObj;
  }

  getOrderItemIds(orderItemIds) {
    let OrderItemIds = [];
    orderItemIds.map(orderItemId=>{
      OrderItemIds.push(parseInt(fromGlobalId(orderItemId).id))
    })
    return OrderItemIds;
  }
}

export default OrderResolver;
