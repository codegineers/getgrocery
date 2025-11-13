import React from 'react';
import {Text,View,TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const DeliveredButton = ({method}) =>
  <TouchableOpacity
    onPress={()=>method()}
    style={{flexDirection:'row',justifyContent:'center',borderRadius:10,backgroundColor:"#00b200", margin:30, padding:8}} onPress={()=>method()}>
    <Text style={{marginTop:3,color:"white",fontSize:18,fontWeight:'600'}}>Delivered</Text>
      <Icon
      name="ios-checkmark-circle"
      style={{marginLeft:10,color:'white', fontSize:27}}
      />
  </TouchableOpacity>

export default DeliveredButton;
