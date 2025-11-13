import React from 'react';
import {Text,View,TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

import styles from '../authentication/styles';

const Buttons = ({title, method, type}) =>
    <TouchableOpacity style={styles.buttons} onPress={()=>method(type)}>
      <Text style={styles.buttonText}>{title}</Text>
      {/* <Icon name="ios-arrow-forward" style={{fontSize:25,color:'white',marginLeft:5}}/> */}
    </TouchableOpacity>


export default Buttons
