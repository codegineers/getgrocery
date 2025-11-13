import React from 'react';
import {View} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import styles from '../../common/styles';

const OrderConfirmButtons = (props) =>
  <View style={[styles.spaceAround,{marginTop:20}]}>
    <Icon
      onPress={()=>props.onConfirmationOrder(false)}
      name="ios-close"
      style={{fontSize:50,color:'red'}} />

    <Icon
      onPress={()=>props.onConfirmationOrder(true)}
      name="ios-checkmark"
      style={{fontSize:50,color:'green'}} />
  </View>

export default OrderConfirmButtons;
