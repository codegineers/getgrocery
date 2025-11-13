import React from 'react';
import {View, Text} from 'react-native';

import styles from '../../common/styles';
import fontStyles from '../../common/fontStyles';

const TotalPrice = (props) =>
  <View style={[styles.spaceBetween, {flex:0.5}]}>
    <Text style={[fontStyles(16, '600', 10), {color:"#EC430C"}]}>Total </Text>
    <Text style={[fontStyles(16, '600', 10), {color:"#EC430C"}]}>
      Rs. {props.getTotalPrice(props.cartItems)}
    </Text>
  </View>

export default TotalPrice;
