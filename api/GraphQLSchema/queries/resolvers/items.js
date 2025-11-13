import {fromGlobalId} from 'graphql-relay';
import models from '../../../models/index';
import Item from '../../../helpers/item';
import getMappedArray from '../../../helpers/mapArrays';
const item = new Item();

class ItemsResolver {
  async itemsResolve(args) {
    let itemObj = {
      edges: []
    }

    let filters = this.getFromGlobalToId(args);
    let where = {
      SubCategoryId: filters.SubCategoryId,
      id: { $notIn: filters.ItemId }
    }
    const allItems = await item.getAll(where, []);
    getMappedArray(itemObj, allItems);
    return itemObj;
  }

  getFromGlobalToId(args) {
    let filters = {ItemId:[]};
    filters.SubCategoryId=parseInt(fromGlobalId(args.SubCategoryId).id);
    args.ItemIds.map(itemId=>{
      filters.ItemId.push(parseInt(fromGlobalId(itemId).id))
    })
    return filters
  }

}

export default ItemsResolver;
