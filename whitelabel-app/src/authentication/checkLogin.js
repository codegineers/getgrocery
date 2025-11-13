import React, {Component} from 'react';
import {View, Text, ScrollView} from 'react-native';

import SignIn from './signin';
import SignUp from './signup';
import Tabs from '../tabs';

import Shop from '../Realm/queries/shop';
const shopObj = new Shop();

class CheckSignIn extends Component {
  constructor(props) {
    super(props)
    this.state = {
      error: '',
      loggedIn: false,
      connection:null,
    }
  }

  componentWillMount() {
    let shop = shopObj.getShop()
    if(shop.length>0) {
      this.setState({loggedIn:true});
    }
  }

  render() {
      if(!this.state.loggedIn)
        return  <SignUp navigator={this.props.navigator} />

      return <Tabs />;
  }
}

export default CheckSignIn;
