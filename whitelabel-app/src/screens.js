import { Navigation } from 'react-native-navigation';

import CheckLogin from './authentication/checkLogin';
import SignIn from './authentication/signin';
import SignUp from './authentication/signup';
import AreaModal from './authentication/areaModal';
import Category from './Category/category';
import SubCategory from './SubCategory/subCategory';
import AddItem from './Item/addItem';
import AddNewItem from './Item/addNewItem';
import Orders from './Order/orders';
import Options from './Item/options';
import Cart from './Cart/cart';

// register all screens of the app (including internal ones)
export function registerScreens() {
  Navigation.registerComponent('checkLogin', () => CheckLogin)
  Navigation.registerComponent('signin', () => SignIn)
  Navigation.registerComponent('signup', () => SignUp)
  Navigation.registerComponent('areaModal', () => AreaModal)
  Navigation.registerComponent('category', () => Category)
  Navigation.registerComponent('subCategory', () => SubCategory)
  Navigation.registerComponent('addItem', () => AddItem)
  Navigation.registerComponent('addNewItem', () => AddNewItem)
  Navigation.registerComponent('orders', () => Orders)
  Navigation.registerComponent('cart', () => Cart)
  Navigation.registerComponent('options', () => Options)
}
