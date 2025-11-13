import React from 'react';
import {TouchableOpacity,View, Text,Image} from 'react-native';
import {CachedImage} from "react-native-cached-image";
import Icon from 'react-native-vector-icons/Ionicons';
import address from '../../../ipconfig';

import styles from '../styles';

const CategoryItem = (props) =>
  <TouchableOpacity
    onPress={()=>props.goToSubCategory(props.category,props.shop)}
    style={[styles.categoryItem, {backgroundColor:"white"}]}>
    <CachedImage
    source={{uri: `https://${address}/${props.category.name}.jpg`}}
    style={{width:160,height:120}}
    resizeMode={"cover"}
    />
    <Text style={{fontSize:17, marginRight:10,fontWeight:"500"}}>{props.category.name}</Text>
  </TouchableOpacity>

export default CategoryItem;
