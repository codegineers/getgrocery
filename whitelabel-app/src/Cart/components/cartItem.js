import React from 'react';
import {TouchableOpacity, View, Text} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const CartItem = (props) =>
  <TouchableOpacity
    style={{flexDirection:'row', justifyContent: 'space-between',margin:8,borderBottomWidth:0.1,paddingBottom:8}}>
    <View style={{flexDirection:'row',justifyContent:'flex-start'}}>
      <Text style={{fontSize:17, color:'green'}}>{props.item.quantity} x</Text>
      <Text style={{marginLeft:10,fontSize:16}}>{props.item.name}</Text>
    </View>
    <View>
      <Text style={{fontSize:16}}>Rs. {props.item.price}</Text>
    </View>
  </TouchableOpacity>

export default CartItem
