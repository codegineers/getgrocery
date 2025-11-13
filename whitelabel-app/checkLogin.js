import React, {Component} from 'react';
import {View, Text, ScrollView, AsyncStorage,Image, ActivityIndicator, StatusBar} from 'react-native';
// var dismissKeyboard = require('react-native-dismiss-keyboard');
// const {graphql, QueryRenderer,commitMutation} = require('react-relay');

// import relayEnvironment from '../../createRelayEnvironment';
// import checkLoginQuery from '../queries/checkLogin';

// var styles = require('./styles')
// var Button = require('../common/button')
import SignIn from './signin';
import Home from '../Home/home';

import UserSchema from '../Realm/models/user';
const Realm = require('realm');
let realm = new Realm({schema: [UserSchema]});

class CheckSignIn extends Component {
  constructor(props) {
    super(props)
    this.state = {
      error: '',
      loggedIn: false,
      connection:null,
      animating:true,
    }
  }

  componentWillMount() {
    let users = realm.objects('User')
    let user = users.slice(0,1)
    if(user.length>0) {this.setState({loggedIn:true})}
  }

  render() {
    StatusBar.setBarStyle('light-content', true);
      if(!this.state.loggedIn)
        return <SignIn navigation={this.props.navigation} />

      return <Home navigation={this.props.navigation} />
  }
}

export default CheckSignIn
