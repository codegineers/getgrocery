import React from 'react';
import {View, Text, TouchableOpacity, Image,StyleSheet} from 'react-native';
import Shimmer from 'react-native-shimmer'

const ShopShimmer = (props) =>
  <View style={{flex:1,margin:8}}>
    <Shimmer duration={2000} animationOpacity={0.2}>
      <Text style={styles.reactLogo}  />
    </Shimmer>
    <Shimmer>
      <Text style={{marginLeft:5}}></Text>
    </Shimmer>
    <Shimmer duration={2000} animationOpacity={0.2}>
      <Text style={{height:40, backgroundColor:"gray"}}></Text>
    </Shimmer>
  </View>

export default ShopShimmer;

const styles = StyleSheet.create({
  loading: {
    marginVertical: 10,
  },
  loadingText: {
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '500',
  },
  reactLogo: {
    width: 150,
    height: 300,
    backgroundColor:"gray"
  },
});
