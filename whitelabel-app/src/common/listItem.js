import React from 'react';
import {View,TouchableOpacity,Text} from 'react-native';
import styles from './styles';
import fontStyles from './fontStyles';

const ListItem = (props) =>
  <TouchableOpacity style={styles.reasonList}
    onPress={()=>props.method(props.text)}>
      <Text style={fontStyles(16,'400',0)}>{props.text}</Text>
  </TouchableOpacity>

export default ListItem;
