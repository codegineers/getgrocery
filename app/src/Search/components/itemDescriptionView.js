import React from 'react';
import {View, TouchableOpacity, Text} from 'react-native';

import styles from '../../common/styles';

const ItemDescription = (props) =>
  <View>
    <Text style={{fontSize:15}}>{props.item.name}</Text>
    <Text style={styles.itemPrice}>Rs. {props.item.price}</Text>
  </View>

export default ItemDescription;
