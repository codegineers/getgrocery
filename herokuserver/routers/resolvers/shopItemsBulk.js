import models from '../../models/index';
import logger from '../../helpers/logger'
const log = new logger();

class ShopItemsBulk {
  async checkItem(req, res) {
    let items = req.body;

    let created = 0;
    let updated = 0;
    let failed = 0;

    let results = await Promise.all(items.map(async (vi) => {
      log.info("shopItemsBulk", "checkItem");

      let vendorItem = this.getParams(vi);

      try {
        log.info("shopItemsBulk", "finding and creating");
        const vendorSubCategory = await this.findOrCreateSubCategory(vendorItem);
        const shopItem = await this.findShopItem(vendorItem);

        if(shopItem == null){
          log.info("shopItemsBulk", `${vendorItem.itemId} item not found`);

          const item = await this.createNewItem(vendorItem, vendorSubCategory);
          const newShopItem = await this.createNewShopItem(vendorItem, item);

          created++;
        }
        else {
          log.info("shopItemsBulk", "updating existing item price");
          await this.updateItemPrice(shopItem, vendorItem);

          updated++;
        }
      }
      catch(err) {
        log.info("shopItemsBulk", "checkItem", err);
        failed++;
      }
    }));

    let status = `created ${created}, updated ${updated} and failed ${failed}`;

    log.info("shopItemsBulk", status);

    res.statusCode = 200;
    res.json({message: status});

  }

  async findOrCreateSubCategory(vendorItem){
    log.info("shopItemsBulk", "findOrCreateSubCategory", vendorItem);
    let vendorSubCategory = await models.VendorSubCategory.find({
      where: {
        vendorSubCategoryId: vendorItem.vendorSubCategoryId,
        ShopId: vendorItem.shopId
      },
      raw:true
    });

    //Return misc category and sub category
    if(vendorSubCategory == null){
      log.info("shopItemsBulk", "findOrCreateSubCategory VendorSubCategory not found");
      return {
        SubCategoryId: 1,
        ShopId: vendorItem.shopId
      }
    }
    else {
      return vendorSubCategory;
    }
  }

  async findShopItem(vendorItem){
    log.info("shopItemsBulk", "findShopItem",vendorItem);

    let shopItem = await models.ShopItem.find({
      where: {
        vendorItemId: vendorItem.itemId
      },
      raw:true
    });

    return shopItem;
  }

  async createNewItem(vendorItem, vendorSubCategory){
    log.info("shopItemsBulk", `createNewItem vendorItemName=${vendorItem.itemName}`);

    let item = await models.Item.create({
        name: vendorItem.itemName,
        SubCategoryId: vendorSubCategory.SubCategoryId
    },
    {
      raw: true
    });

    log.info("New item created");
    return item;
  }

  async createNewShopItem(vendorItem, item){
    log.info("shopItemsBulk", `createNewShopItem vendorItemId=${vendorItem.itemId}`);

    let shopItem = await models.ShopItem.create({
        ShopId: vendorItem.shopId,
        ItemId: item.id,
        vendorItemId: vendorItem.itemId,
        barCode: vendorItem.barCode,
        price: vendorItem.price
    },
    {
      raw: true
    });

    log.info("New shop item created");
    return shopItem;
  }

  async updateItemPrice(shopItem, vendorItem) {
    log.info("shopItemsBulk", "updateItemPrice, vendorItemId=", vendorItem.itemId);

    let updateRequest = await models.ShopItem.update(
      {
        price: vendorItem.price,
        barCode: vendorItem.barCode,
        SubCategoryId: vendorItem.SubCategoryId
      },
      {where: {ItemId: shopItem.ItemId}
    });

    log.info("shopItemsBulk", `Item ${vendorItem.itemId} updated`);
  }

  getParams(item){
    log.info("shopItemsBulk", "item", item);

    return {
      vendorSubCategoryId: item.CategoryID2Column,
      shopId: item.ShopId,
      itemName: item.Item,
      price: item.Price,
      itemId: item.ItemId,
      barCode: item.BarCode
    }
  }
}

export default ShopItemsBulk;
