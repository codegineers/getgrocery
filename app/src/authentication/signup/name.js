import React, { Component } from 'react';

import SignUpNameBox from '../components/signupNameBox';
import {AlertMessage} from '../../common/alert';

class SignUpName extends Component {
  static navigatorButtons = {
    leftButtons: [
      {
        title: 'Cancel',
        id: 'close'
      }
    ]
  }

  constructor(props) {
    super(props);
    this.state = {
      email: '',
      mobile: '',
      // error: false,
    }
    this.changeInputValue = this.changeInputValue.bind(this)
    this.setError = this.setError.bind(this)
    this.onPressContinue = this.onPressContinue.bind(this)
    this.props.navigator.setOnNavigatorEvent(this.onNavigatorEvent.bind(this));
  }

  onNavigatorEvent(event) {
    if (event.id == 'close') {
      this.props.navigator.dismissModal({})
    }
  }

  render() {
    let states = {
      email:this.state.email,
      mobile: this.state.mobile,
      error: this.state.error
    };

    return (
      <SignUpNameBox
      states={states}
      changeInputValue={this.changeInputValue}
      method={this.onPressContinue}
      />
    );
  }

  changeInputValue(type, value) {
    this.setState({[type]: value, error:false})
  }

  setError(errorBool, animatedBool) {
    this.setState({error: errorBool, animating: animatedBool})
  }

  onPressContinue() {
    let isValidate = this.validate();
    if(isValidate) {
      this.props.navigator.push({
        screen: 'signUpPassword',
        title: 'SignUp',
        passProps: {
          states: { email:this.state.email, mobile:this.state.mobile }
        }
      })
    }
  }

  validate() {
    if(this.state.mobile.length<11 || this.state.mobile.length>11) {
      AlertMessage("Invalid Mobile Number")
    } else if(!this.state.mobile || !this.state.email) {
      AlertMessage("All Fields Required")
    } else {
      return true;
    }
  }

}

export default SignUpName;
