import React from 'react'
import {Item, Label, Input} from 'native-base';

const Inputs = ({labelName,value,type,onChangeText,styles}) =>
    <Item floatingLabel style={styles}>
      <Label>{labelName}</Label>
      <Input value={value}
             style={{flex:1}}
             autoCapatilize={false}
             onChangeText={(text)=>onChangeText(text, type)} />
    </Item>

export default Inputs;
