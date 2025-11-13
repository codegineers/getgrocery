import React from 'react';
import {View, Text} from 'react-native';

import styles from '../../common/styles';

const ItemName = (props) =>
  <View style={{justifyContent:'space-around'}}>
    <Text style={props.fontStyles}>
      {props.name}
    </Text>
  </View>

export default ItemName;
