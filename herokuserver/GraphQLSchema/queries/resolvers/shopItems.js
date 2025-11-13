import {fromGlobalId} from 'graphql-relay';
import Shop from '../../../helpers/shop';
import ShopItem from '../../../helpers/shopItem';
import models from '../../../models';
import getMappedArray from '../../../helpers/mapArrays';
import _ from 'lodash';
import logger from '../../../helpers/logger'
const log = new logger();

const shop = new Shop();
const shopItem = new ShopItem();

class ShopItemsResolver {
  async shopItemResolve(args) {
    log.debug("ShopItemsResolver", "shopItemResolve", args);
    const {ShopId, SubCategoryId, first, after} = args;
    const shopId = this.getFromGlobalToId(ShopId);
    const Shop = await shop.getById(shopId);
    const subCategoryId = this.getFromGlobalToId(SubCategoryId);
    let shopItemsObj = { edges: [], pageInfo: {hasNextPage:false, endCursor:null}};
    if(args.mutation) {
      const addedItems = await this.forShopItemMutation(shopItemsObj,args, Shop, subCategoryId);
      return addedItems;
    } else {
      return await this.forShopItemQuery(first, after, shopItemsObj, Shop, subCategoryId)
    }
  }

  async forShopItemMutation(shopItemsObj,args, Shop, SubCategoryId) {
    log.debug("ShopItemsResolver", "forShopItemMutation");

    const shopItems = Shop.getItems({where: {id:args.addedItems.map(i=>i.ItemId)}})
    return await this.mapArray(shopItemsObj, shopItems, SubCategoryId, true);
  }

  async forShopItemQuery(first, after, shopItemsObj, Shop, SubCategoryId) {
    // log.debug("ShopItemsResolver", "forShopItemQuery");
    const items = await models.Item.findAll({
      where: {
        SubCategoryId: SubCategoryId
      },
      order: ['name'],
      include: [{
        model: models.Shop,
        where: {
          id: Shop.id
        }
      }],
      limit: first,
      offset: after
    });

    _.map(items, (item) => {
      _.map(item.dataValues.Shops, (shop) => {
        shopItemsObj.edges.push({
          node: {
            id: item.dataValues.id,
            name: item.dataValues.name,
            price: shop.dataValues.ShopItem.dataValues.price,
            imageUrl: item.dataValues.image
          }
        })
      })
    })

    if(shopItemsObj.edges.length==0) {
      let allShopItems = this.checkNextPage(shopItemsObj, false, first, after);
      return allShopItems;
    }

    let allShopItems = this.checkNextPage(shopItemsObj, true, first, after);
    return allShopItems;
  }

  checkNextPage(shopItemsObj, bool, first, after) {
    shopItemsObj.pageInfo.hasNextPage = bool;
    shopItemsObj.pageInfo.endCursor=first+after;
    return shopItemsObj;
  }

  getFromGlobalToId(args) {
    log.debug("ShopItemsResolver", "getFromGlobalToId", args);

    return parseInt(fromGlobalId(args).id);
  }

  async mapArray(obj, shopItems, SubCategoryId, mutation) {
    log.debug("ShopItemsResolver", "mapArray");

    await shopItems
    .then(items=>{
      items.map(item=>{
        log.debug("ShopItemsResolver", "mapArray|shopItems resolved");
        if(SubCategoryId==item.dataValues.SubCategoryId) {
          this.mapArrays(obj, item)
        } else return;
      })
    })
    return obj;
  }

  mapArrays(obj, item) {
    log.debug("ShopItemsResolver", "mapArrays");

    obj.edges.push({
      node: {
        id: item.dataValues.id,
        name: item.dataValues.name,
        price: item.dataValues.ShopItem.dataValues.price
      }
    });

    log.debug("ShopItemsResolver", "mapArrays", obj.edges.map(one=>one));
    return obj;
  }

}

export default ShopItemsResolver;
