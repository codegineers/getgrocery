import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import Button from '../../common/button';
import Inputs from './inputs';
import AreaInput from './areaInput';

const SignUpBox = (props) =>
  <View style={{flex:1,margin:10}}>
    <Inputs
      labels={["Shop Name", "Mobile"]}
      states={props.states}
      types={["shopName", "mobile"]}
      setValues={props.setValues} />

    <AreaInput
    states={props.states}
    setValues={props.setValues}
    navigator={props.navigator} />

    <Button title="Create Shop" method={props.buttonMethod} />
    {/* <Button title="Login" method={props.goToLogin} /> */}
  </View>

export default SignUpBox;
