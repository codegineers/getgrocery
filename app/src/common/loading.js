import React from 'react'
import {View, ActivityIndicator,Text} from 'react-native';

const indicator = ({animating, fullLoading}) =>
  fullLoading ?
  <View style={{flex:1, alignItems:"center", justifyContent:"center",backgroundColor:"#f07f13"}}>
    {Indicator(animating,"white")}
    <Text style={{color:"white"}}>Please Wait...</Text>
  </View> :
  <View style={{flex:1, backgroundColor:"#f1f1f1"}}>
    {Indicator(animating, "green")}
  </View>

export default indicator;

function Indicator(animating, color) {
  return (
    <ActivityIndicator
    animating={animating}
    style={[{height: 80}]}
    color={color}
    size="large"/>
  )
}
