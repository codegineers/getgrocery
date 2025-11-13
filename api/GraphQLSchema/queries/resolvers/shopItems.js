import {fromGlobalId} from 'graphql-relay';
import Shop from '../../../helpers/shop';
import getMappedArray from '../../../helpers/mapArrays';

const shop = new Shop();

class ShopItemsResolver {
  async shopItemResolve(args) {
    const ShopId = this.getFromGlobalToId(args.ShopId)
    const Shop = await shop.getById(ShopId);
    const SubCategoryId = this.getFromGlobalToId(args.SubCategoryId);
    let shopItemsObj = { edges: [] };
    if(args.mutation) {
      const addedItems = await this.forShopItemMutation(shopItemsObj,args, Shop, SubCategoryId);
      return addedItems;
    } else {
      return await this.forShopItemQuery(shopItemsObj,Shop, SubCategoryId)
    }
  }

  async forShopItemMutation(shopItemsObj,args, Shop, SubCategoryId) {
    const shopItems = Shop.getItems({where: {id:args.addedItems.map(i=>i.ItemId)}})
    return await this.mapArray(shopItemsObj, shopItems, SubCategoryId, true);
  }

  async forShopItemQuery(shopItemsObj,Shop, SubCategoryId) {
    const shopItems = Shop.getItems();
    return await this.mapArray(shopItemsObj, shopItems, SubCategoryId);
  }

  getFromGlobalToId(args) {
    return parseInt(fromGlobalId(args).id);
  }

  async mapArray(obj, shopItems, SubCategoryId, mutation) {
    await shopItems
    .then(items=>{
      items.map(item=>{
        console.log("sub " + SubCategoryId);
        console.log("items Sub " + item.dataValues.SubCategoryId)
        if(SubCategoryId==item.dataValues.SubCategoryId) {
          console.log("same")
          this.mapArrays(obj, item)
        } else return;
      })
    })
    return obj
  }

  mapArrays(obj, item) {
    obj.edges.push({
      node: {
        id: item.dataValues.id,
        name: item.dataValues.name,
        price: item.dataValues.ShopItem.dataValues.price
      }
    });
    console.log(obj.edges.map(one=>one))
    return obj;
  }

}

export default ShopItemsResolver;
