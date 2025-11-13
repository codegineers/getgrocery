import React, {Component} from 'react';
import {View, Text, ScrollView} from 'react-native';
import {QueryRenderer} from 'react-relay';
import environment from '../../createRelayEnvironment';
import {Answers} from 'react-native-fabric';

import SignIn from './signin';
import Tabs from '../tabs';
import Loading from '../common/loading';
import UserLoginQuery from '../GraphQLQueries/userLogin';
import User from '../Realm/queries/user';
const userObj = new User();

class CheckSignIn extends Component {
  static navigatorStyle = {
    navBarHidden:true
  }
  constructor(props) {
    super(props)
    this.state = {
      error: '',
      loggedIn: false,
      connection:null,
    }
  }

  componentWillMount() {
    let user = userObj.getUser();
    if(user.length>0) {
      this.setState({loggedIn:true});
    }
  }

  render() {
    if(this.state.loggedIn) {
      return (
      <QueryRenderer
        environment={environment}
        query={UserLoginQuery}
        variables={{email: userObj.getUser()[0].email}}
        render={({error, props}) => {
          if(props) {
            Answers.logLogin('Email', true, {user:userObj.getUser()[0].email})
            return <Tabs />
          } else return <Loading animating={true} fullLoading={true}/>;
        }
      }/>
      )
    } else {
      return <SignIn navigator={this.props.navigator} />
    }
  }
}

export default CheckSignIn;
