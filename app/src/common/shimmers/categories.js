import React from 'react';
import {TouchableOpacity,View, Text,Image} from 'react-native';
import Shimmer from 'react-native-shimmer';

import styles from '../styles';

const CategoryShimmer = (props) =>  {
  let categories = [];
  for(let i=0;i<4;i++) {
    categories.push(
      <View style={{flex:1}} key={i}>
        <View style={{height:120,flexDirection:"row", backgroundColor:"#e9e9e9"}}>
          <View style={{flex:1}}>
            <Shimmer>
              <Text style={{height:120,backgroundColor:"gray"}}  />
            </Shimmer>
          </View>
          <View style={{flex:1,marginLeft:10,justifyContent:"center"}}>
            <Shimmer>
              <Text style={{height:30,backgroundColor:"gray"}}></Text>
            </Shimmer>
          </View>
        </View>
      </View>
    )
  }
  return (
    <View style={{flex:1, marginTop:5}}>
      {categories}
    </View>
  )
}

export default CategoryShimmer;
