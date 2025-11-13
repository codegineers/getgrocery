import React, {Component} from 'react';
import {View, Text, TextInput} from 'react-native';

const Input = (props) =>
  <View style={{margin:10,padding:8,backgroundColor:'white'}}>
    <Text style={{fontWeight:'100'}}>{props.title}</Text>
    <TextInput style={{marginTop:3}}
      placeholder={props.placeholder}
      value={props.value}
      onChangeText={text=>props.setInput(text, props.type)} />
  </View>

export default Input;
