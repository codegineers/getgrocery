import React from 'react';
import {View, Text, ScrollView} from 'react-native';

import Input from './input';
import Button from './button';

class SignUpNameBox extends React.Component {
  render() {
    const states = this.props.states;
    return (
      <ScrollView
        keyboardDismissMode='interactive'
        contentContainerStyle={{flex:1, justifyContent:'center', alignItems:'center'}}>

            <Input labelName={'Email'}
                    value={states.name}
                    type={'email'}
                    changeInputValue={this.props.changeInputValue} />

            <Input labelName={'Mobile'}
                    value={states.mobile}
                    type={'mobile'}
                    changeInputValue={this.props.changeInputValue} />

            <Button title={"Continue"} method={this.props.method} />

      </ScrollView>
    );
  }

}

export default SignUpNameBox;
