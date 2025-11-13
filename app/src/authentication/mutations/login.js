import {QueryRenderer, commitMutation, config} from 'react-relay';
import environment from '../../../createRelayEnvironment';
import {Answers} from 'react-native-fabric';

import User from '../../Realm/queries/user';
const user = new User();

import StartAppWithTabs from '../../../startAppWithTabs';

import {AlertMessage} from '../../common/alert';
import mutation from '../../GraphQLQueries/mutations/login';

export default function(inputs, changeInputValue) {
  const variables = {
    input: {
      email: inputs.email,
      password: inputs.password,
    }
  }
  changeInputValue("logging", true);
  commitMutation(
    environment,
    {
      mutation,
      variables,
      onCompleted: (res, errors) => {
        changeInputValue("logging", false);
        if(res.userLogin===null) {AlertMessage('Invalid Credentials');return;}
        Answers.logLogin('Email', true, {user: res.userLogin.id});
        user.checkUser(
          parseInt(res.userLogin.id),
          res.userLogin.email,
          res.userLogin.mobile
        );
        new StartAppWithTabs();
      },
    }
  )
}
