import React, {Component} from 'react';
import {TouchableOpacity, View, Text, ScrollView} from 'react-native';

import Input from './input'
import Button from './button';

class SignInBox extends Component {
  render() {
    const states = this.props.states;
    return (
        <ScrollView
          keyboardDismissMode='interactive'
          contentContainerStyle={{flex:1,justifyContent:'center',alignItems:'center'}}>

            <Input labelName={'Email'}
                    error={states.error}
                    value={states.email}
                    type={'email'}
                    changeInputValue={this.props.changeInputValue}/>

            <Input labelName={'Password'}
                    error={states.error}
                    value={states.password}
                    type={'password'}
                    changeInputValue={this.props.changeInputValue}/>

          <Button title={"Login"} method={this.props.onPressLogin} />

          <TouchableOpacity style={{alignItems:'center', marginTop:30}}
            onPress={()=>this.props.onPressSignup()}>
            <Text>
              Don't have an account? <Text style={{color:'orange'}}>Sign Up</Text>
            </Text>
          </TouchableOpacity>

        </ScrollView>
    )
  }

}

export default SignInBox;
