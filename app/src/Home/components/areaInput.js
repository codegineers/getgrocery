import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {Item, Label,Input} from 'native-base';

const AreaInput = (props) =>
  <Item floatingLabel style={{marginTop:20,marginRight:20,marginLeft:20}}>
    <Label>Area</Label>
    <Input
      value={props.area}
      onFocus={()=>props.navigator.showModal({
            screen:'areaModal',
            title: "Location Area",
            passProps: {area: props.area, setValues:props.setValues}
          })
      }
    />
  </Item>

export default AreaInput
