import React from 'react';
import {Text,View,TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

import styles from '../authentication/styles';

const Button = ({title, method}) =>
  <TouchableOpacity style={[styles.buttons, {flexDirection:'row',justifyContent:'center'}]} onPress={()=>method()}>
    <Text style={styles.buttonText}>{title}</Text>
    <Icon
    name="ios-arrow-forward"
    style={{marginLeft:5,color:'white', fontSize:23}}
    />
  </TouchableOpacity>

export default Button;
