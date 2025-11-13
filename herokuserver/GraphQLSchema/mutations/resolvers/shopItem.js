import models from '../../../models/index';

import getIds from './common';

class ShopItemResolver {
  async shopItemResolve(input) {
    const {items, ShopId} = input;
    let allItems = this.getItemsIds(items, ShopId);
    const answer = await this.checkIfExists(allItems)
    return allItems;
  }

  getItemsIds(items, ShopId) {
    let Items = [];
    items.map(item=>{
      let {itemId, shopId} = getIds(item.id, ShopId, "itemId", "shopId");
      Items.push({
        ItemId: itemId,
        ShopId: shopId,
        price: item.price
      })
    })
    return Items;
  }

  async checkIfExists(items) {
    return Promise.all(await items.map(item=>{
      return models.ShopItem.findOrCreate({
        where: {ShopId: item.ShopId, ItemId: item.ItemId},
        defaults: {
          price: item.price
        }
      })
    })
    )
  }

}

export default ShopItemResolver;
