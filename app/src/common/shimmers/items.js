import React from 'react';
import {TouchableOpacity,View, Text,Image} from 'react-native';
import Shimmer from 'react-native-shimmer';

import styles from '../styles';

const ItemShimmer = (props) =>  {
  let items = [];
  for(let i=0;i<5;i++) {
    items.push(
      <View style={{flex:1,margin:5}} key={i}>
        <View style={{height:140,flexDirection:"row", backgroundColor:"#e9e9e9"}}>
          <View>
            <Shimmer>
              <Text style={{width:80, height:80,backgroundColor:"gray"}}  />
            </Shimmer>
          </View>
          <View style={{margin:5,justifyContent:"flex-start"}}>
            <Shimmer>
              <Text style={{width:200,height:15,backgroundColor:"gray"}}></Text>
            </Shimmer>

            <Shimmer style={{marginTop:3, width:30, height:15}}>
              <Text style={{backgroundColor:"gray"}}></Text>
            </Shimmer>

            <Shimmer style={{marginTop:10, width:80, height:30}}>
              <Text style={{backgroundColor:"gray"}}></Text>
            </Shimmer>
          </View>
        </View>
      </View>
    )
  }
  return (
    <View style={{flex:1}}>
      {items}
    </View>
  )
}

export default ItemShimmer;
