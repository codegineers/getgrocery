import models from '../../../models/index';

import Shop from '../../../helpers/shop';
const shop = new Shop();

class ShopsResolver {

  async shopsResolve(args) {
    let shopObj = {edges:[]};
    let shops = await shop.getAll({id:3});
    return this.mapArray(shopObj, shops);
  }

  mapArray(shopObj, shops) {
    shops.map(one=>{
      shopObj.edges.push({
        node: {
          id:one.id,
          name:one.name,
          image: one.image,
          status:one.status,
          location:one.location,
          mobile:one.mobile,
          minOrder:one.minOrder,
          deliveryTime:one.deliveryTime
        }
      });
    });
    return shopObj;
  }

}

module.exports = ShopsResolver;
