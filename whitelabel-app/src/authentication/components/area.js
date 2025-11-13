import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {Separator} from 'native-base';

const Area = (props) =>
  <View style={{padding:8,backgroundColor:'#ececec'}}>
    <Text style={{fontSize:18,fontWeight:'300',margin:5}}>{props.area}</Text>
  </View>

export default Area;
