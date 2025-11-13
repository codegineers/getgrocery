import React from 'react';
import {View, Text, ScrollView} from 'react-native';

import Input from './input';
import Button from './button';

class SignUpPasswordBox extends React.Component {
  render() {
    const states = this.props.states;
    return (
      <ScrollView
        keyboardDismissMode='interactive'
        contentContainerStyle={{flex:1, justifyContent:'center', alignItems:'center'}}>
            <Input labelName={'Password'}
                    value={states.password}
                    type={'password'}
                    changeInputValue={this.props.changeInputValue}/>

            <Input labelName={'Confirm Password'}
                    value={states.confirmPassword}
                    type={'confirmPassword'}
                    changeInputValue={this.props.changeInputValue}/>

            <Button title={"SignUp"} method={this.props.method} />
      </ScrollView>
    );
  }

}

export default SignUpPasswordBox;
