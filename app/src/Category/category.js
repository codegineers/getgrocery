import React from 'react';
import {QueryRenderer,graphql} from 'react-relay';
import {Platform} from 'react-native';
import environment from '../../createRelayEnvironment';
import getAllCategoriesQuery from '../GraphQLQueries/getAllCategories';
import deleteCartMutation from './mutations/deleteCart';
import ShopStore from '../Stores/shopStore';

import User from '../Realm/queries/user';
const user = new User();

import CategoryShimmer from '../common/shimmers/categories';
import {leftButtons, rightButtons} from '../common/customButtons';
import {iconsMap} from '../app-icons';
import CategoryBox from './components/categoryBox';
import {AlertPrompt} from '../common/alert';
import {navigatorStyle} from '../common/navigatorStyle';

class Category extends React.Component {
  constructor(props) {
    super(props);
    user.setMinOrder(props.shop.minOrder);
    this.setButton();
    this.goToSubCategory = this.goToSubCategory.bind(this);
    this.removeShop = this.removeShop.bind(this);
    this.props.navigator.setOnNavigatorEvent(this.onNavigatorEvent.bind(this));
  }

  componentWillMount() {
    ShopStore.shopStatus[0] = this.props.shop.status;
    ShopStore.shopStatus[1] = this.props.shop.id;
  }

  setButton() {
    this.props.navigator.setButtons({
      leftButtons: leftButtons('customBackButton', 'component', 'customButton'),
      rightButtons:rightButtons()
    })
  }


  onNavigatorEvent(event) {
    if (event.type == 'DeepLink' || event.id=='close') {
      user.getUser()[0].shopSelected ?
      AlertPrompt("You have already selected this shop, if you go back, your cart will become empty.", this.removeShop)
      :
      this.props.navigator.pop();
    } if(event.id=='search') {
      this.props.navigator.push({
        screen: "search",
        animationType: "fade",
        passProps: {Shop: this.props.shop}
      })
    }
  }

  removeShop() {
    user.isShopSelected(false);
    deleteCartMutation(user.getUser()[0].id);
    this.props.navigator.pop();
  }

  render() {
    return (
      <QueryRenderer
        environment={environment}
        query={graphql`
          query categoryQuery($shopId: ID) {
            viewer {
              ...categoryBox_viewer
            }
          }
        `}
        variables={{shopId: this.props.shop.id}}
        render={({error, props}) => {
          if(props) {
            return (
              <CategoryBox
              store={ShopStore}
              navigator={this.props.navigator}
              shop={this.props.shop}
              goToSubCategory={this.goToSubCategory}
              viewer={props.viewer} />
            )
          }
          return <CategoryShimmer />
        }
      }/>
    )
  }

  goToSubCategory(category, shop) {
    this.props.navigator.push({
      screen: 'subCategory',
      title: category.name,
      passProps: {CategoryId: category.id, shop:shop},
      navigatorStyle: navigatorStyle(),
      backButtonTitle: "Back"
    })
  }

}

export default Category;
