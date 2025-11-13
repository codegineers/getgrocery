import React from 'react';
import {View, Text, Platform, ToastAndroid} from 'react-native';

import styles from './styles';

const IOSNotification = (props) =>
  <View style={{flex:1}}>
    <View style={[styles[props.text],{width:380,height:75,justifyContent:"center",alignItems:"center"}]}>
      <Text style={{marginTop:10,color:'white',fontSize:16,fontWeight:'800'}}>
        {
          props.text=='confirmed' ?
              <Text>Your order is on pending, We will contact you soon.</Text>
        :
          "Your order was " + props.text
        }
      </Text>
    </View>
  </View>

export default IOSNotification;
