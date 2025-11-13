import React from 'react';
import {View, Text} from 'react-native';

import AddressView from './addressView';

const HomeBox = (props) =>
  <View style={{flex:1, backgroundColor:'#ededed'}}>
    <AddressView  {...props}  />
  </View>


export default HomeBox;
