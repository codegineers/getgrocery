import React, { Component } from 'react';
import SignUpPasswordBox from '../components/signupPasswordBox';

import StartAppWithTabs from '../../../startAppWithTabs';
import {AlertMessage} from '../../common/alert';

import SignupMutation from '../mutations/createUser';

class SignUpPassword extends Component {
  constructor(props) {
    super(props);
    this.state = {
      password: '',
      confirmPassword: ''
    }
    this.changeInputValue = this.changeInputValue.bind(this)
    this.setError = this.setError.bind(this)
    this.onPressSignUp = this.onPressSignUp.bind(this)
  }

  render() {
    let states = {
      password:this.state.password,
      confirmPassword: this.state.confirmPassword
    };

    return (
      <SignUpPasswordBox
      states={states}
      changeInputValue={this.changeInputValue}
      method={this.onPressSignUp}
      />
    );
  }

  changeInputValue(type, value) {
    this.setState({[type]: value, error:false})
  }

  setError(errorBool, animatedBool) {
    this.setState({error: errorBool, animating: animatedBool})
  }

  onPressSignUp() {
    const isValidate = this.checkPasswords();
    if(isValidate) {
      const inputs = {
        email: this.props.states.email,
        mobile: this.props.states.mobile,
        password: this.state.password
      }
      SignupMutation(inputs, StartAppWithTabs)
    } return;
  }

  checkPasswords() {
    if(!this.state.password || !this.state.confirmPassword) {
      AlertMessage("All Fields Required");
    } else if(this.state.password === this.state.confirmPassword)  {
      return true;
    } else {
      AlertMessage("Passwords do not match");
    }
  }

}

export default SignUpPassword;
