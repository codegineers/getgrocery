import models from '../../../models/index';
import fromGlobalToId from '../../common/fromGlobalToId';
import Item from '../../../helpers/item';
import _ from 'lodash';
const item = new Item();

class Search {
  async searchItems(searchQuery, ShopId) {
    let itemsObj = {edges: []};
    if(searchQuery.length==0 || searchQuery==' ') {return {edges:[]}}
    let shopId = fromGlobalToId(ShopId);
    let searchFilters = this.searchItemFilter(searchQuery);
    let filterJoins = this.getFilterJoins(shopId);
    let items = await item.getAll(searchFilters, filterJoins);
    const mappedItems = this.mapArray(itemsObj, items);
    return mappedItems;
  }

  mapArray(obj, array) {
    _.map(array, (one) => {
      _.map(one.Shops, (shopItems) => {
        obj.edges.push({
          node: {
            id: one.id,
            name: one.name,
            imageUrl: one.image,
            price: shopItems.dataValues.ShopItem.price
          }
        })
      })
    })
    return obj;
  }

  getFilterJoins(ShopId) {
    return [
      {
        model: models.Shop,
        where: {id: ShopId},
        through: {
          attributes: ["price"]
        }
      }
    ]
  }

  searchItemFilter(searchQuery) {
    return {
      name: {
        $iLike: '%'+searchQuery+'%'
      }
    }
  }
}

export default Search;
