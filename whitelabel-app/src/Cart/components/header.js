import React from 'react';
import {View,ScrollView, Text} from 'react-native';

import styles from '../../common/styles';
import fontStyles from '../../common/fontStyles';

const Header = (props) =>
  <View style={[styles.spaceBetween, {borderBottomWidth:0.2}]}>
    <Text style={fontStyles(19,'500',10)}>Order</Text>
  </View>

export default Header;
