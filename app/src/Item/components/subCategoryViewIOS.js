import React from 'react';
import {View,TouchableOpacity, Text, Image} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

import styles from '../../common/styles';

const SubCategoryView = (props) =>
  <View style={{flexDirection:'row', justifyContent:'space-between'}}>
    <Text style={{fontSize:17,fontWeight:'500'}}>
      {props.subCategory.name}
    </Text>
    {/* <TouchableOpacity
      onPress={()=>props.goToSellAllItems()}
      style={{flexDirection:"row"}}>
      <Text style={{fontSize:16,margin:3,color:'#0e7afe'}}>See All</Text>
      <Icon name="ios-arrow-forward"
      style={{fontSize:23, marginTop:1,color:'#0e7afe'}} />
    </TouchableOpacity> */}
  </View>

export default SubCategoryView;
