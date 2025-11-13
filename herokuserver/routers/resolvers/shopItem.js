import models from '../../models/index';
import logger from '../../helpers/logger'
const log = new logger();

class ShopItem {
  async checkItem(req, res) {
    let vendorItem = this.getParams(req);
    log.info("shopItem", "checkItem", vendorItem);

    try {
      log.info("shopItem", "finding and creating");
      const vendorSubCategory = await this.findOrCreateSubCategory(vendorItem);
      let shopItem = await this.findShopItem(vendorItem);
      
      if(shopItem == null){
        log.info("shopItemsBulk", `${vendorItem.itemId} item not found`);

        const item = await this.createNewItem(vendorItem, vendorSubCategory);
        shopItem = await this.createNewShopItem(vendorItem, item);

        res.statusCode = 201;
        res.json({message: "created"})
      }
      else {
        console.log("existing item");
        console.log(shopItem);
        log.info("shopItem", "updating existing item price");
        await this.updateItemPrice(shopItem, vendorItem);

        res.statusCode = 200;
        res.json({message: "updated"})
      }
    }
    catch(err) {
      log.info("shopItem", "checkItem", err);
      res.statusCode = 400;
      res.json({message: "something went wrong"});
    }

  }

  async findOrCreateSubCategory(vendorItem){
    log.info("shopItem", "findOrCreateSubCategory", vendorItem);
    let vendorSubCategory = await models.VendorSubCategory.find({
      where: {
        vendorSubCategoryId: vendorItem.vendorSubCategoryId,
        ShopId: vendorItem.shopId
      },
      raw:true
    });

    //Return misc category and sub category
    if(vendorSubCategory == null){
      log.info("shopItem", "findOrCreateSubCategory VendorSubCategory not found");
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
    log.info("shopItem", "findShopItem",vendorItem);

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
    log.info("shopItem", "updateItemPrice, vendorItemId=", vendorItem.itemId);

    let updateRequest = await models.ShopItem.update(
      {
        price: vendorItem.price,
        barCode: vendorItem.barCode,
        SubCategoryId: vendorItem.SubCategoryId
      },
      {where: {ItemId: shopItem.ItemId}
    });
    log.info("shopItem", updateRequest);
  }

  getParams(req){
    log.info("shopItem", "Request Body", req.body);
    return {
      vendorSubCategoryId: req.body.CategoryID2Column,
      shopId: req.body.ShopId,
      itemName: req.body.Item,
      price: req.body.Price,
      itemId: req.body.ItemId,
      barCode: req.body.BarCode
    }
  }
}

export default ShopItem;
