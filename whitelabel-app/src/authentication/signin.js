import React, {Component} from 'react';

import SignInBox from './components/signinBox';

class SignIn extends Component {
  constructor() {
    super();
    this.state = {
      mobile: '',
      password: ''
    }
  }
  render() {
    return (
      <SignInBox />
    )
  }
}

export default SignIn;
