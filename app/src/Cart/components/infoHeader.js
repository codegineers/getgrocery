import React from 'react';
import {View,ScrollView, Text} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

import styles from '../../common/styles';
import fontStyles from '../../common/fontStyles';

const InfoHeader = (props) =>
  <View style={[styles.spaceBetween, {borderTopWidth:0.5,backgroundColor:"white"}]}>
    <Text style={fontStyles(19,'500',10)}>My Info</Text>
    <Icon
    onPress={()=>props.goToChangeAddress()}
    name="md-create"
    style={{fontSize:25,margin:10,color:"#6ABD3C"}} />
  </View>

export default InfoHeader;
