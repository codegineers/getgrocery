  import ShopSchema from '../models/shop';
const Realm = require('realm');
let realm = new Realm({schema: [ShopSchema]});

class Shop {
  checkShop(id, name, mobile) {
    let shop = this.getShop();
    if(shop.length==0)  {
      this.create(id, name, mobile);
      return;
    }
    this.update(shop, id, name, mobile);
    return;
  }

  create(id, name, mobile)  {
    console.log(id)
    console.log(name)
    realm.write(() => {
      let shop = realm.create('Shop', {
        id: id,
        name: name,
        mobile: mobile
      });
    })
    return
  }

  update(shop, id, name, mobile) {
    realm.write(() => {
      shop[0].id = id
      shop[0].name = name
      shop[0].mobile = mobile
    });
    console.log(shop);
    return;
  }

  getShop() {
    let shops = realm.objects('Shop');
    let shop = shops.slice(0,1)
    return shop;
  }
}


export default Shop;
