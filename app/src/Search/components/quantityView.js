import React from 'react';
import {View, TouchableOpacity, Text} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

import styles from '../../common/styles';

const QuantityView = (props) =>
  <View style={{width:80,flexDirection:"row",justifyContent:"space-between"}}>
    <Icon name="ios-remove-circle-outline"
    style={styles.quantityButtons}
    onPress={()=>props.onQuantityChange(props.item,false)} />
    <Text style={{fontSize:12,marginTop:6,color:"#EC430C"}}>{props.item.quantity}</Text>
    <Icon
    name="ios-add-circle-outline"
    style={styles.quantityButtons}
    onPress={()=>props.onQuantityChange(props.item,"increase")}/>
  </View>

export default QuantityView;
