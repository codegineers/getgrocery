import React, {Component} from 'react';

import {AlertMessage} from '../common/alert';
import Loading from '../common/loading';
import SignInBox from './components/signinBox';
import LoginMutation from './mutations/login';

class SignIn extends Component {

  constructor(props) {
    super(props)
    this.state = {
      email: '',
      password: '',
      logging: false
    };

    this.changeInputValue = this.changeInputValue.bind(this)
    this.onPressSignup = this.onPressSignup.bind(this)
    this.onPressLogin = this.onPressLogin.bind(this)
  }

  render() {
    let states = {email: this.state.email,password:this.state.password}
    return (
        this.state.logging ?
        <Loading animating={true} fullLoading={true}/>:
        <SignInBox
        states={states}
        changeInputValue={this.changeInputValue}
        onPressLogin={this.onPressLogin}
        onPressSignup={this.onPressSignup}
        />
    )
  }

  changeInputValue(type, value) {
    this.setState({[type]: value})
  }

  onPressLogin() {
    let isValid = this.validate()
    const variables = {
      email: this.state.email,
      password: this.state.password
    }
    if(isValid) {
      LoginMutation(variables, this.changeInputValue);
    } return;
  }

  validate() {
    if(this.state.email && this.state.password) {
      return true;
    } else {
      AlertMessage("All Fields Required")
    }
  }

  onPressSignup() {
    this.props.navigator.showModal({
      screen: 'signUpName',
      title: 'SignUp'
    });
  }
}

export default SignIn;
