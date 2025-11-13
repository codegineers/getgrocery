import React from 'react';
import {View,ScrollView, Text} from 'react-native';

import styles from '../../common/styles';
import fontStyles from '../../common/fontStyles';

const Header = (props) =>
  <View style={[styles.spaceBetween, {borderBottomWidth:0.2,backgroundColor:"white"}]}>
    <Text style={fontStyles(19,'500',10)}>My Order</Text>
    <Text
      onPress={()=>props.setEdit()}
      style={[fontStyles(15, '400', 10),{color:'#6ABD3C'}]}>{props.edit ? "Done" : "Edit"}</Text>
  </View>

export default Header;
