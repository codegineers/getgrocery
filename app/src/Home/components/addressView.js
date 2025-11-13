import React from 'react';
import {View,ScrollView,Text} from 'react-native';

import Input from '../../common/input';
import Button from '../../common/button';
import AreaInput from './areaInput';

const AddressView = (props) =>
  <View style={{flex:1,justifyContent: 'center', alignItems:'center'}}>
    <ScrollView contentContainerStyle={{marginTop:20,borderWidth:1,borderColor:'#6ABD3C',backgroundColor:'white',width:350,height:330,borderRadius:10}}>
      <AreaInput
      area={props.area}
      navigator={props.navigator}
      setValues={props.setValues}
      />
      <Input
      labelName={"Street/House No"}
      value={props.street}
      onChangeText={props.setValues}
      type={"street"}
      styles={{marginTop:10,marginRight:20, marginLeft:20}}
      />
      <Input
      labelName={"Enter Mobile"}
      value={props.mobile}
      onChangeText={props.setValues}
      type={"mobile"}
      styles={{marginTop:10,marginRight:20, marginLeft:20}}
      />
      <View style={{flex:1,alignItems:'center',justifyContent:'center'}}>
        <Button
          title={"Get My Location"}
          method={props.method}
        />
      </View>
      <View style={{alignItems:"center", justifyContent:"center"}}>
        <Text style={{margin:5,color:"gray"}}>
          * Allow Location so you don't have to write it manually.
        </Text>
      </View>
    </ScrollView>
  </View>

export default AddressView;
