import React from 'react';
import {View,ScrollView, Text} from 'react-native';

import styles from '../../common/styles';

const PriceView = (props) =>
  <View style={styles.spaceBetween}>
    <Text style={props.fontStyles}>{props.title}</Text>
    <Text style={props.fontStyles}>
      Rs. {props.total}
    </Text>
  </View>

export default PriceView;
