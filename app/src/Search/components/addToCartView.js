import React from 'react';
import {View, TouchableOpacity, Text} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

import styles from '../../common/styles';

const AddToCart = (props) =>
  props.item.quantity > 0 ?
    <TouchableOpacity
      onPress={()=>props.addItemToCart(props.item, props.viewerId)}
      style={{padding:7,borderRadius:15,backgroundColor:"#EC430C",marginRight:5,flexDirection:"row", justifyContent:"flex-end"}}>
      <Text style={{fontSize:12,color:"white"}}>Add To Cart</Text>
    </TouchableOpacity>
    :null

export default AddToCart;
