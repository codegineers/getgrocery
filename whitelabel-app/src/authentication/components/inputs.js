import React from 'react';
import {View, Text} from 'react-native';
import { Item, Input, Label, Icon } from 'native-base';

const Inputs = (props) =>
  <View>
    <Item floatingLabel>
      <Label>{props.labels[0]}</Label>
      <Input
        value={props.states[props.types[0]]}
        onChangeText={(shopName)=>props.setValues(shopName,props.types[0])} />
    </Item>
    <Item floatingLabel style={{marginTop:10}}>
      <Label>{props.labels[1]}</Label>
      <Input
        value={props.states[props.types[1]]}
        onChangeText={(mobile)=> props.setValues(mobile,props.types[1])} />
    </Item>
  </View>

export default Inputs;
