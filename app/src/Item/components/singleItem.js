import React from 'react';
import {View,TouchableOpacity, Text, Image} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

import styles from '../../common/styles';
import AddToCartView from './addToCartView';
import ItemView from './itemView';

const Item = (props) =>
  <View style={styles.itemView}>
    {props.item.clicked ?
      <AddToCartView
      item={props.item}
      onItemPress={props.onItemPress}
      onQuantityChange={props.onQuantityChange}
      />:
      <ItemView
      subCategory={props.subCategory}
      item={props.item}
      onItemPress={props.onItemPress}
      />
    }
  </View>

export default Item;
