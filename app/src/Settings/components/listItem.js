import React from 'react';
import {View, Text,TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const ListItem = (props) =>
  <TouchableOpacity style={{flexDirection:'row', justifyContent:'space-between',margin:15,borderBottomWidth:0.3,paddingBottom:5}}>
    <Text style={{marginTop:2}}>{props.title}</Text>
    <Icon name="ios-arrow-forward" style={{fontSize:25}} />
  </TouchableOpacity>

export default ListItem;
