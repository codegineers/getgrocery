import React from 'react';
import {TouchableOpacity, View, Text} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const CartItem = (props) =>
  <TouchableOpacity
    onPress={()=>props.goToUpdateCart ? props.goToUpdateCart(props.item,props.viewerId):null}
    style={{flexDirection:'row', justifyContent: 'space-between',margin:8,borderBottomWidth:0.1,paddingBottom:4}}>
    <View style={{flex:5,flexDirection:'row',justifyContent:'flex-start'}}>
      {props.edit ?
        <Icon
        name="ios-remove-circle"
        onPress={()=>props.deleteCartItem(props.item, props.viewerId)}
        style={{color:'red',fontSize:22}} /> :
        <Text style={{fontSize:15, color:'#6ABD3C'}}>{props.item.quantity} x</Text>
      }
      <Text style={{marginLeft:10,fontSize:15,flex:1}}>{props.item.name}</Text>
    </View>
    <View style={{flex:1, alignItems:"flex-end",marginLeft:5}}>
      <Text style={{fontSize:15}}>Rs. {props.item.price}</Text>
    </View>
  </TouchableOpacity>

export default CartItem
