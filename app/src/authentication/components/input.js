import React from 'react'
import {Item, Label, Input} from 'native-base';

const Inputs = ({labelName,value,type,changeInputValue}) =>
    <Item floatingLabel style={{margin:10,width:250}}>
      <Label>{labelName}</Label>
      <Input value={value}
             style={{flex:1}}
             autoCapatilize={false}
             secureTextEntry={type=='password' ||type=='confirmPassword' ?
                              true: false}
             onChangeText={(text)=>changeInputValue(type, text)} />
    </Item>

export default Inputs;
