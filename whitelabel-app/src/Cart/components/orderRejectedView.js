import React from 'react';
import {View,ScrollView, Text} from 'react-native';
import styles from '../../common/styles';
import ListItem from '../../common/listItem';

const OrderRejected = (props) =>
  <View>
    <Text style={{fontSize:18,margin:12}}>Reason</Text>
    <ListItem
      method={props.onReasonPress}
      text={props.rejectReasons[0]} />
    <ListItem
      method={props.onReasonPress}
      text={props.rejectReasons[1]} />
  </View>

export default OrderRejected;
