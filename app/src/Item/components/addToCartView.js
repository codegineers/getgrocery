import React from 'react';
import {View,TouchableOpacity, Text, Image} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

import styles from '../../common/styles';

const AddToCartView = (props) =>
  <View style={{marginTop:5, width:120}}>
    <View style={{flexDirection:'row', justifyContent:'space-between'}}>
      <Icon name="ios-remove-circle"
      style={styles.quantityButtons}
      onPress={()=>props.onQuantityChange(props.item,false)}/>
      <Text style={{marginTop:3, color:"#EC430C"}}>{props.item.quantity}</Text>
      <Icon
      name="ios-add-circle"
      style={styles.quantityButtons}
      onPress={()=>props.onQuantityChange(props.item,"increase")}/>
    </View>
    <View style={{marginTop:3,alignItems:'center'}}>
      <Text
        style={{color:"#EC430C"}}
        onPress={()=>props.onItemPress(props.item, props.item.quantity>0?true:false)}>
        {props.item.quantity>0 ?
          "Add to Cart" : "Cancel"
        }
      </Text>
    </View>
  </View>

export default AddToCartView;
