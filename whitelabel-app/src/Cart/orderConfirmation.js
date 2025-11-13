import React from 'react';
import {View, Text} from 'react-native';

class OrderConfirmation extends React.Component {

  constructor(props) {
    super(props);
    this.props.navigator.setOnNavigatorEvent(this.onNavigatorEvent.bind(this));
  }

  onNavigatorEvent(event) {
    if(event.id=='close') {
      this.props.navigator.dismissModal();
    }
  }

  render() {
    return (
      <View>
        <Text>
          Order Confirmed
        </Text>
      </View>
    )
  }

}

export default OrderConfirmation;
