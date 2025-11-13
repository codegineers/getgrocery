import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {ListItem} from 'native-base';

const BlockList = (props) =>
  <ListItem onPress={()=>props.setValues(props.block)}>
    <Text>{props.block}</Text>
  </ListItem>

export default BlockList;
