import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const OrderItem = (props) =>
  <TouchableOpacity
    onPress={()=>props.goToOrderDetails(props.order.user.id,props.order)}
    style={{flexDirection:'row',justifyContent:'space-between',margin:10,borderBottomWidth:0.3,paddingBottom:10}}>
    <View>
      <Text>#Order No. {props.order.id}</Text>
      <Text>Mobile: {props.order.user.mobile}</Text>
      <Text>Delivery Address: {props.order.user.deliveryAddress}</Text>
      <Text>Status: {props.order.status}</Text>
    </View>
    <Icon name="ios-arrow-forward" style={{fontSize:25,marginTop:8}} />
  </TouchableOpacity>


export default OrderItem;
