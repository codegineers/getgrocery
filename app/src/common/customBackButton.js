import React from 'react';
import {TouchableOpacity, Text} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {Navigation} from 'react-native-navigation';

const CustomButton = (props) =>
  <TouchableOpacity
    onPress={()=>Navigation.handleDeepLink({link:"shop"})}
    style={{flexDirection:'row', justifyContent:'flex-start',marginLeft:-8,marginTop:2}}>
    <Icon name="ios-arrow-back" style={{fontSize:34,color:"white"}} />
    <Text style={{marginLeft:5,marginTop:7, fontSize:17, color:"white"}}>Shops</Text>
  </TouchableOpacity>

export default CustomButton;
