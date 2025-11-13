import React from 'react';
import {QueryRenderer} from 'react-relay';
import {observer} from 'mobx-react';

import User from '../Realm/queries/user';
import CartBox from './components/cartBox';
import Loading from '../common/loading';
import ShopStatus from '../Stores/shopStore';
import PhoneConnection from '../Stores/phoneConnection';
import {navigatorStyle} from '../common/navigatorStyle';
import {AlertMessage} from '../common/alert';
import ConnectionError from '../common/connectionError';
import environment from '../../createRelayEnvironment';
import query from '../GraphQLQueries/getCart';
import DeleteCartItem from './mutations/deleteCartItem';
import RequestOrder from './mutations/requestOrder';

const user = new User();

@observer
class Cart extends React.Component {
  constructor(props) {
    super(props);
    this.state = {edit: false, userInfoChange:false};
    this.currentUser = user.getUser();
    this.setEdit = this.setEdit.bind(this);
    this.deleteCartItem = this.deleteCartItem.bind(this);
    this.goToUpdateCart = this.goToUpdateCart.bind(this);
    this.requestOrder = this.requestOrder.bind(this);
    this.goToChangeAddress = this.goToChangeAddress.bind(this);
    this.props.navigator.setOnNavigatorEvent(this.onNavigatorEvent.bind(this));
  }

  componentWillMount() {
    if(this.currentUser.length<1) {
      this.currentUser = [
        {mobile: null, street:null, area:null}
      ];
    }
  }

  onNavigatorEvent(event) {
    if(event.id=="didAppear") {
      this.setState({userInfoChange:true});
    }
    if (event.id === 'bottomTabSelected') {
      this.props.navigator.setTabBadge({badge:null});
    }
  }

  goToChangeAddress() {
    this.props.navigator.showModal({
      screen: 'home',
      title: "Select Address",
      navigatorStyle: navigatorStyle()
    })
  }

  setEdit() {
    if(this.state.edit) {
      this.setState({edit: false});
    } else {
      this.setState({edit: true})
    }
  }

  deleteCartItem(item, viewerId) {
    DeleteCartItem(item, viewerId);
  }

  requestOrder(items) {
    if(!ShopStatus.shopStatus[0]) {AlertMessage("Shop is Closed"); return;}
    if(user.getTotal()<user.userInfo.minOrder) {
      AlertMessage("Minimum Order Should Be Of" + user.userInfo.minOrder +" Rupees");
      return;
    }
    RequestOrder(items, this.props.navigator);
  }

  getTotalPrice(cartItems) {
    let total=0;
      cartItems.edges.map(cartItem=>{
        total+=(cartItem.node.price*cartItem.node.quantity);
      })
    return total;
  }

  goToUpdateCart(item, viewerId) {
    this.props.navigator.showModal({
      screen: 'updateCart',
      title: 'Update Cart',
      passProps: {item: item, viewerId:viewerId},
      navigatorStyle: navigatorStyle()
    })
  }

  render() {
    const variables = {
      UserId:user.getUser().length>0 ? user.getUser()[0].id:null,
      status:["pending"],
      first:20
    }
    if(!PhoneConnection.connected) {return <ConnectionError />}
    return (
      <QueryRenderer
        environment={environment}
        query={query}
        variables={variables}
        render={({error, props}) => {
          if(props) {
            return (
              <CartBox
              mobile={this.currentUser[0].mobile}
              deliveryAddress={this.currentUser[0].street+" "+this.currentUser[0].area}
              navigator={this.props.navigator}
              goToChangeAddress={this.goToChangeAddress}
              goToUpdateCart={this.goToUpdateCart}
              setEdit={this.setEdit}
              deleteCartItem={this.deleteCartItem}
              requestOrder={this.requestOrder}
              getTotalPrice={this.getTotalPrice}
              edit={this.state.edit}
              viewer={props.viewer}
              user={user}
              />
            )
          }
          return <Loading animating={true} />
        }
      }/>
    )
  }
}

export default Cart;
