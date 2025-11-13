import models from '../../../models/index';

import pubsub from '../../subscriptions/pubsub';
import getJoinFilters from '../../common/getJoinFilters';
import fromGlobalToId from '../../common/fromGlobalToId';

import User from '../../../helpers/user';
import Order from '../../../helpers/order';
import OrderItem from '../../../helpers/orderItem';
import ShopNotification from '../../common/shopNotifications';
import SendNotification from '../../../helpers/notifications';

const userHelper = new User();
const orderHelper = new Order();
const orderItemHelper = new OrderItem();

const userAttributes = ['mobile', 'notificationId'];
const shopAttributes = ['name', 'location', 'notificationId'];

class OrderResolver {
  async requestOrder(input) {
    const {OrderItemId, deliveryAddress, UserId, mobile} = input;
    const cartObj = {edges:[]};
    this.checkCustomerMobile(UserId, mobile);
    let orderItemId = fromGlobalToId(OrderItemId);
    let orderItem = await orderItemHelper.getOne({id:orderItemId});
    await orderHelper.update(
      {id: orderItem.OrderId},
      {status:'confirmed',deliveryAddress:deliveryAddress}
    )
    let statusFilter = {  $or: ['confirmed']  };
    let userOrder = await this.getOrder(orderItem.OrderId,statusFilter,'User',userAttributes);
    let shopOrder = await this.getOrder(orderItem.OrderId,statusFilter,'Shop',shopAttributes);
    this.publishPayload(userOrder);
    ShopNotification(shopOrder.Shop.notificationId);
    this.publishCustomerOrder(shopOrder);
  }

  async checkCustomerMobile(UserId,mobile) {
    let user = await userHelper.getOne({id:UserId});
    if(user.mobile==mobile && user.id==UserId) return;
    await userHelper.update({id:user.id},{mobile});
  }

  async orderFilter(OrderId, statusFilter, type, attributes) {
    return await this.getOrder(
      OrderId, statusFilter, type, attributes
    )
  }

  async confirmOrder(input) {
    const {OrderId, status, reason} = input;
    let orderId = fromGlobalToId(OrderId);
    const cartObj = {edges:[]};
    await orderHelper.update(
      {id:orderId},
      {status:status,reason:reason}
    )
    let statusFilter = {  $or: ['accepted', 'rejected'] };
    let order = await this.getOrder(orderId,statusFilter,'Shop',shopAttributes);
    this.publishCustomerOrder(order);
    let user = await models.User.findOne({where:{id:order.UserId}});
    SendNotification(user.notificationId, status, reason);
    return this.mapArray(cartObj, order, user);
  }

  async orderDelivered(input) {
    let orderId = fromGlobalToId(input.OrderId);
    const cartObj = {edges:[]};
    await orderHelper.update(
      {id:orderId},
      {status: "delivered"}
    )
    let statusFilter = {$in: ["delivered"]};
    let order = await this.getOrder(orderId,statusFilter, 'User', userAttributes);
    let orderForCustomer = await this.getOrder(orderId, statusFilter, 'Shop', shopAttributes);
    SendNotification(order.User.dataValues.notificationId, "delivered");
    this.publishCustomerOrder(orderForCustomer);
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
    const payload = {
      orderConfirmed: {
        node: {
          id: order.id,
          status: order.status,
          orderedAt: order.updatedAt,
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

  publishCustomerOrder(order) {
    let payload = {
      customerOrder: {
        node: {
          id: order.id,
          orderedAt: order.updatedAt,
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
    pubsub.publish('customerOrder', payload);
  }

  mapArray(cartObj, order, user) {
    cartObj.edges.push({
      node: {
        id: order.id,
        status: order.status,
        orderedAt: order.updatedAt,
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

}

export default OrderResolver;
