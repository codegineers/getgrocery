import React, {Component} from 'react';
import {AlertIOS} from 'react-native';

import StartAppWithTabs from '../../startAppWithTabs';
import SignupBox from './components/signupBox';

import createShopMutation from './mutations/createShop';

class SignUp extends Component {

  constructor(props) {
    super(props);

    this.state = {
      shopName: '',
      mobile: '',
      area: ''
    };

    this.setValues = this.setValues.bind(this);
    this.createShop = this.createShop.bind(this);
    this.goToLogin = this.goToLogin.bind(this);
  }

  createShop() {
    let isValid = this.validate();
    if(isValid) {
      const variables = {
        name:this.state.shopName,
        mobile: this.state.mobile,
        area: this.state.area
      };

      createShopMutation(variables, this.showError, StartAppWithTabs);
    }
  }

  validate() {
    if(this.state.shopName && this.state.area) {
      return true;
    } else if(this.state.mobile.length<10) {
      this.showError('Invalid Mobile Number')
    } else {
      this.showError('All Fields Required')
    }
  }

  showError(error) {
    AlertIOS.alert(error);
  }

  setValues(value, type) {
    this.setState({[type]: value})
  }

  goToLogin() {
    this.props.navigator.push({
      screen: "signin",
      title: "Login"
    })
  }

  render() {
    const states = {
      shopName:this.state.shopName,
      mobile: this.state.mobile,
      area: this.state.area
    };

    return (
      <SignupBox
        navigator={this.props.navigator}
        setValues={this.setValues}
        states={states}
        buttonMethod={this.createShop}
        goToLogin={this.goToLogin}
      />
    )
  }
}

export default SignUp;
