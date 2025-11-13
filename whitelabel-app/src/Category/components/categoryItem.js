import React from 'react';
import {TouchableOpacity,View, Text,Image} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

import styles from '../styles';

const CategoryItem = (props) =>
  <TouchableOpacity
    onPress={()=>props.goToSubCategory(props.category)}
    style={styles.categoryItem}>
    <Image source={{uri: "http://127.0.0.1:4010/"+props.category.image}}
    style={{width:130,height:100}}/>
    <Text style={{fontSize:17}}>{props.category.name}</Text>
    <Icon name="ios-arrow-forward" style={{fontSize:25}}/>
  </TouchableOpacity>

export default CategoryItem;
