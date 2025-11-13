import React from 'react';
import {View, Text, ScrollView} from 'react-native';

const OrderTypes = (props) =>
  <View style={{flex:1}}>
    <View style={{backgroundColor:"gray"}}>
      <Text style={{margin:10, fontSize:17,color:"white"}}>{props.heading}</Text>
    </View>
    <ScrollView>
      {props.renderOrders(props.orders, props.type)}
    </ScrollView>
  </View>

export default OrderTypes;
