import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {Item, Label,Input} from 'native-base';

const AreaInput = (props) =>
<Item floatingLabel style={{marginTop:10}}>
  <Label>Address</Label>
  <Input
    value={props.states.area}
    onFocus={()=>props.navigator.showModal({
          screen:'areaModal',
          title: "Location Area",
          passProps: {area: props.states.area, setValues:props.setValues}
        })}
  />
</Item>

export default AreaInput
