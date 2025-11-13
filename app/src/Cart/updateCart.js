import React from 'react';

import UpdateCartView from './components/updateCartView';
import DeleteCartItem from './mutations/deleteCartItem';

import updateCartItem from './mutations/updateCartItem';

class UpdateCart extends React.Component {
  static navigatorButtons = {
    leftButtons: [
      {
        title: "Cancel",
        id: 'close'
      }
    ]
  }

  constructor(props) {
    super(props);
    this.state = {quantity: props.item.quantity};
    this.props.navigator.setOnNavigatorEvent(this.onNavigatorEvent.bind(this));
    this.onQuantityChange = this.onQuantityChange.bind(this);
    this.onUpdateCart = this.onUpdateCart.bind(this);
  }

  onNavigatorEvent(event) {
    if(event.id=='close') {
      this.props.navigator.dismissModal();
    }
  }

  onQuantityChange(type) {
    if(!type && this.state.quantity==0) return;

    if(type=='increase') {
      this.setState({quantity: this.state.quantity+1});
      return;
    }

    this.setState({quantity: this.state.quantity-1});
  }

  onUpdateCart(item) {
    if(this.state.quantity==0) {
      DeleteCartItem(this.props.item, this.props.viewerId);
      this.props.navigator.dismissModal();
      return;
    };

    updateCartItem(item, this.state.quantity);
    this.props.navigator.dismissModal();
  }

  render() {
    return (
      <UpdateCartView
        quantity={this.state.quantity}
        onQuantityChange={this.onQuantityChange}
        onUpdateCart={this.onUpdateCart}
        item={this.props.item} />
    )
  }

}

export default UpdateCart;
