import { Navigation } from 'react-native-navigation';

// import CheckLogin from './authentication/checkLogin';
// import SignUpName from './authentication/signup/name';
// import SignUpPassword from './authentication/signup/password';
import Home from './Home/home';
import Cart from './Cart/cart';
import UpdateCart from './Cart/updateCart';
import Orders from './Order/orders';
import OrderedItems from './OrderedItem/orderedItems';
import Settings from './Settings/settings';
import AreaModal from './Home/areaModal';
import Shop from './Shop/shop';
import Category from './Category/category';
import SubCategory from './SubCategory/subCategory';
import Search from './Search/search';
// import AllItems from './Item/allItems';

import Notification from './common/inAppNotification';
import CustomButton from './common/customBackButton';

export function registerScreens() {
  // Navigation.registerComponent('checkLogin', () => CheckLogin)
  // Navigation.registerComponent('signUpName', () => SignUpName)
  // Navigation.registerComponent('signUpPassword', () => SignUpPassword)
  Navigation.registerComponent('home', () => Home)
  Navigation.registerComponent('cart', () => Cart)
  Navigation.registerComponent('updateCart', () => UpdateCart)
  Navigation.registerComponent('orders', () => Orders)
  Navigation.registerComponent('orderedItems', () => OrderedItems)
  Navigation.registerComponent('settings', () => Settings)
  Navigation.registerComponent('areaModal', () => AreaModal)
  Navigation.registerComponent('shop', () => Shop)
  Navigation.registerComponent('category', () => Category)
  Navigation.registerComponent('subCategory', () => SubCategory)
  Navigation.registerComponent('search', () => Search)
  // Navigation.registerComponent('allItems', () => AllItems)

  Navigation.registerComponent('notification', () => Notification)
  Navigation.registerComponent('customButton', () => CustomButton)
}
