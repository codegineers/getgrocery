import UserSchema from '../models/user';
import setNotificationId from '../../authentication/mutations/setNotificationId';
import realm from '../realm';

class User {
  constructor() {
    this.userInfo = realm.objects('User').slice(0,1)[0];
  }

  create(id, email, mobile, notificationId) {
    realm.write(() => {
      let user = realm.create('User', {
        id: id,
        shopSelected: false,
        email: email,
        mobile: mobile,
        area: 'null',
        street: 'null',
        minOrder: 0,
        notificationId:notificationId,
        cartTotal:0
      });
    });
    return;
  }

  delete() {
    realm.write(() => {
      let users = realm.objects('User');
      realm.delete(users);
      return
    });
  }

  update(mobile, street, area) {
    let user = this.getUser()[0];
    realm.write(() => {
      user.mobile = mobile;
      user.street = street;
      user.area = area;
    });
    return;
  }

  isShopSelected(shopSelected) {
    let user = this.getUser()[0];
    realm.write(()=>{
      user.shopSelected = shopSelected;
    })
    return user.shopSelected;
  }

  getUser() {
    let users = realm.objects('User');
    let user = users.slice(0,1)
    return user;
  }

  getStreet() {
    let user = this.getUser();
    if(user.length==0) return;
    return user[0].street;
  }

  getArea() {
    let user = this.getUser();
    if(user.length==0) return;
    return user[0].area;
  }

  getFullLocation() {
    let user = this.getUser();
    if(user.length==0) return;
    return user[0].street+", "+user[0].area;
  }

  checkLocation(street,area,userObj) {
    let currentStreet = userObj.getStreet();
    let currentArea = userObj.getArea();
    if(currentStreet==street && currentArea==area) {return;}
    this.updateLocation(street,area);
  }

  updateLocation(newStreet,area) {
    let user = this.getUser();
    realm.write(() => {
      user[0].street = newStreet;
      user[0].area = area;
    });
    return;
  }

  checkNotificationId(token) {
    let user = this.getUser()[0];
    if(user && user.notificationId=='null') {
      setNotificationId(user.id, token);
      realm.write(() => {
        user.notificationId = token;
      });
    }

    return;
  }

  increaseTotal(price) {
    let user = this.getUser()[0];
    realm.write(()=> {
      user.cartTotal = user.cartTotal + price;
    });
  }

  decreaseTotal(price) {
    let user = this.getUser()[0];
    realm.write(() => {
      user.cartTotal = user.cartTotal - price;
    });
  }

  getTotal() {
    let user = this.getUser()[0];
    return user.cartTotal;
  }

  setCartEmpty() {
    let user = this.getUser()[0];
    realm.write(() => {
      user.cartTotal = 0;
    });
  }

  setMinOrder(price) {
    let user = this.getUser()[0];
    realm.write(() => {
      user.minOrder = price;
    })
  }

}

export default User;
