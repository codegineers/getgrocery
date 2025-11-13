import models from '../../../models/index';

import Shop from '../../../helpers/shop';
const shop = new Shop();

class ShopsResolver {

  async shopsResolve(args) {
    let {location} = args;
    console.log(location)
    let filters = this.getFilters(location);
    return await shop.getAll(filters);
  }

  getFilters(location) {
    return {
      location: {
        $like: location
      }
    }
  }

}

module.exports = ShopsResolver;
