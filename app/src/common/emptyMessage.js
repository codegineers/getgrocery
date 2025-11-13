import React from 'react';
import {View, Text} from 'react-native';

const EmptyMessage = (props) =>
  <View style={{flex:1,alignItems:'center', justifyContent:'center'}}>
    {props.icon}
    <Text style={{marginTop:10}}>{props.message}</Text>
  </View>

export default EmptyMessage;
