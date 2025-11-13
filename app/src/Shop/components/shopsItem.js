import React from 'react';
import {View, Text, TouchableOpacity, Image} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {CachedImageBackground} from "react-native-img-cache";

import address from '../../../ipconfig';
import styles from '../../common/styles';

const Shop = (props) => {
  return (
    <TouchableOpacity
      style={{margin:10}}
      onPress={()=>props.goToCategories(props.shop)}>
      <View style={{flex:1}}>
        <CachedImageBackground
        source={{uri: `https://${address}/${props.shop.name.replace(/ /g, '%20')}.jpg`}}
        style={{height:300}}
        resizeMode={"cover"}>
        <View style={{alignItems:"flex-end", backgroundColor:"rgba(0,0,0,0)"}}>
          <Text style={{backgroundColor:"white",padding:5}}>Delivers in {props.shop.deliveryTime}</Text>
        </View>
      </CachedImageBackground>
      </View>
      <View style={{backgroundColor:"white"}}>
        <Text style={{marginTop:3,fontSize:17,fontWeight:'800',marginLeft:5}}>{props.shop.name}</Text>
      </View>
      <View style={[styles.spaceBetween, {backgroundColor:"white"}]}>
        <Text style={getStyles("black")}>Min Order Rs.{props.shop.minOrder}</Text>
        {props.shop.status ?
          <Text style={getStyles("#6ABD3C")}>Open</Text>:
          <Text style={getStyles("red")}>Closed</Text>
        }
      </View>
    </TouchableOpacity>
  )
}

export default Shop;

function getStyles(color) {
  return {
    fontSize:15,
    margin:4,
    fontWeight:"500",
    color
  }
}
