import React from 'react';
import {View,TouchableOpacity, Text, Image} from 'react-native';
import {CachedImage} from "react-native-cached-image";
import Icon from 'react-native-vector-icons/Ionicons';
import address from '../../../ipconfig';

import styles from '../../common/styles';

const ItemView = (props) => {
  let imageUrl = `https://${address}/all/${props.item.imageUrl}`
  let noImageUrl = `https://${address}/all/noImage.jpg`
  return (
    <TouchableOpacity
      onPress={()=>props.onItemPress(props.item)}>
      <CachedImage
        source={{uri: props.item.imageUrl ? imageUrl : noImageUrl}}
        style={{width:120,height:120}}
        resizeMode={"cover"}
      />
      <Text style={{marginTop:5,fontSize:15, width:220}}>{props.item.name}</Text>
      <Text style={styles.itemPrice}>Rs.{props.item.price}</Text>
    </TouchableOpacity>
  )
}

export default ItemView;
