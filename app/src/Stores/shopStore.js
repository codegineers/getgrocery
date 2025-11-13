import {autorun, observable, compute} from 'mobx';

class ShopStore {
  @observable shopStatus = [true, '123'];

  changeStatus(shop) {
    this.shopStatus[0] = shop.status;
    this.shopStatus[1] = shop.id;
  }

}

let store = new ShopStore;
export default store;
