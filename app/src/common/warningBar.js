import React from 'react';
import {View, Text} from 'react-native';

const WarningBar = (props) =>
  <View style={{backgroundColor:"#EC430C",alignItems:"center"}}>
    <Text style={{color:"white",fontSize:15,fontWeight:"600"}}>{props.message}</Text>
  </View>

export default WarningBar;
