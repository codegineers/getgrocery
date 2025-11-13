import React from 'react';
import {TouchableOpacity, Text, Image} from 'react-native';

const Item = ({item, navigator, subCategoryId, viewerId}) =>
  <TouchableOpacity
    onPress={()=>navigator.showModal({
      screen:'options',
      title: item.name,
      passProps: {item:item, viewerId:viewerId, subCategoryId: subCategoryId}
    })}
    style={{margin:5}}>
    {/* <Image source={require('../../images/dairy.jpg')}
    style={{width:120,height:100}}/> */}
    <Text style={{fontSize:12}}>Name: {item.name}</Text>
    <Text style={{fontSize:12}}>Price: {item.price}</Text>
  </TouchableOpacity>

export default Item;
