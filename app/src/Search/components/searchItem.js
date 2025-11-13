import React from 'react';
import {createFragmentContainer} from 'react-relay';
import {CachedImage} from "react-native-cached-image";
import {View, TouchableOpacity, Text} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import address from '../../../ipconfig';

import ItemDescriptionView from './itemDescriptionView';
import QuantityView from './quantityView';
import AddToCartView from './addToCartView';
import styles from '../../common/styles';

const SearchItem = (props) => {
  let imageUrl = `https://${address}/all/${props.item.imageUrl}`;
  let noImageUrl = `https://${address}/all/noImage.jpg`;
  return (
    <View
      style={[styles.spaceBetween,{marginTop:3,backgroundColor:"white"}]}>
        <View style={{margin:5}}>
          <CachedImage
          resizeMode={"cover"}
          source={{uri: props.item.imageUrl ? imageUrl : noImageUrl}}
          style={{width:80,height:80}}
          />
        </View>
        <View style={{margin:5,marginRight:2,flex:1,justifyContent:"space-between"}}>
          <ItemDescriptionView item={props.item} />
          <View style={{marginTop:5,flexDirection:"row",justifyContent:"space-between"}}>
            <QuantityView
              item={props.item}
              onQuantityChange={props.onQuantityChange} />
            <AddToCartView {...props} />
          </View>
        </View>
    </View>
  )
}

export default SearchItem;
