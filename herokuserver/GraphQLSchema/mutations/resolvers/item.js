import models from '../../../models/index';
import {fromGlobalId} from 'graphql-relay';

import Item from '../../../helpers/item';
const itemHelper = new Item();

import Shop from '../../../helpers/shop';
const shopHelper = new Shop();

import ShopItem from '../../../helpers/shopItem';
const shopItemHelper = new ShopItem();

import logger from '../../../helpers/logger'
const log = new logger();

class ItemResolver {
  async addItem(input) {
    log.info("ItemResolver", "addItem", input);
    const {item, ShopId, SubCategoryId} = input;
    let itemObj = {edges: []};
    const {subCategoryId, shopId} = this.getIds(SubCategoryId, ShopId, "subCategoryId", "shopId");
    let addItemFilters = this.addItemFilters(item, subCategoryId);
    let createdItem = await models.Item.findOrCreate({
      where: {id: item.id},
      defaults: {name: item.name, SubCategoryId:subCategoryId}
    });
    let shop = await shopHelper.getById(shopId);
    shop.addItem(createdItem[0].dataValues.id, {through: {price: input.item.price}});
    return this.mapItem(
      itemObj,
      createdItem[0].dataValues.id,
      createdItem[0].dataValues.name,
      item.price
    );
  }

  async deleteItem(input) {
    log.info("ItemResolver", "deleteItem", input);

    const {item, ShopId} = input;
    const {itemId, shopId} = this.getIds(item.id, ShopId, "itemId", "shopId");
    const deleteItemFilters = this.itemFilters(itemId,shopId);
    await shopItemHelper.delete(deleteItemFilters);
    return {deletedId: input.item.id};
  }

  async updateItem(input) {
    log.info("ItemResolver", "updateItem", input);

    let itemObj = {edges:[]};
    const {item, ShopId} = input;
    const {itemId, shopId} = this.getIds(item.id, ShopId, "itemId", "shopId");
    const updateItemFilters = this.itemFilters(itemId,shopId);
    const fields = {price: input.item.price}
    await shopItemHelper.update(updateItemFilters, fields);
    return this.mapItem(
      itemObj,
      updateItemFilters.ItemId,
      item.name,
      item.price
    );
  }

  addItemFilters(item, subCategoryId) {
    log.info("ItemResolver", "addItemFilters", {
      item: item,
      subCategoryId: subCategoryId
    });

    let addItem = {};
    addItem.name = item.name;
    addItem.SubCategoryId = subCategoryId;
    return addItem;
  }

  itemFilters(itemId, shopId) {
    log.info("ItemResolver", "itemFilters", {
      itemId: itemId,
      shopId: shopId
    });

    let item = {};
    item.ItemId = itemId;
    item.ShopId = shopId;
    return item;
  }

  mapItem(itemObj, id, name, price) {
    log.info("ItemResolver", "mapItem");

    itemObj.edges.push({
      node: {
        id: id,
        name: name,
        price: price
      }
    });
    log.info("ItemResolver", "mapItem", itemObj.edges.map(one=>one))
    return itemObj;
  }

  getIds(arg1, arg2, arg1Name, arg2Name) {
    log.info("ItemResolver", "getIds");

    let arg1Id = this.getFromGlobalToId(arg1);
    let arg2Id = this.getFromGlobalToId(arg2);
    let args = {[arg1Name]: arg1Id, [arg2Name]: arg2Id};
    return args;
  }

  getFromGlobalToId(args) {
    log.info("ItemResolver", "getFromGlobalToId", args);

    return parseInt(fromGlobalId(args).id);
  }

}

export default ItemResolver;
