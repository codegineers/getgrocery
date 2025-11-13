import React from 'react';
import {View, Text} from 'react-native';

import styles from '../../common/styles';
import fontStyles from '../../common/fontStyles';

const TotalPrice = (props) =>
  <View style={[styles.spaceBetween, {flex:0.5}]}>
    <Text style={fontStyles(19, '500', 10)}>Total:</Text>
    <Text style={fontStyles(19, '500', 10)}>
      Rs. {props.getTotalPrice(props.cartItems)}
    </Text>
  </View>

export default TotalPrice;
