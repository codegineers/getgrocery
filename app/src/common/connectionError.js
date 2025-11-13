import React from 'react';
import {View, Text} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons'

const ConnectionError = (props) =>
  <View style={{alignItems:'center', justifyContent:'center', flex:1}}>
    <MaterialCommunityIcons name="alert" style={{fontSize:100}}/>
    <Text style={{fontSize:16,marginTop:10}}>You are not Connected to the Internet</Text>
    <Text onPress={()=>props.reRender()}>Retry</Text>
  </View>

export default ConnectionError;
