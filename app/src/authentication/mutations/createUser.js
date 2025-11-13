import {QueryRenderer, commitMutation, config} from 'react-relay';
import environment from '../../../createRelayEnvironment';
import {Answers} from 'react-native-fabric';

import User from '../../Realm/queries/user';
const user = new User();

// import StartAppWithTabs from '../../../startAppWithTabs';

import {AlertMessage} from '../../common/alert';
import mutation from '../../GraphQLQueries/mutations/createDemoUser';

export default async () => {
  const variables = {};
  commitMutation(
    environment,
    {
      mutation,
      variables,
      onCompleted: async(res, errors) => {
        if(res.createDemoUser===null) {return;}
        Answers.logSignUp('Email', true, {user: res.createDemoUser.id});
        Answers.logLogin('Email', true, {user: res.createDemoUser.id});
        await user.create(
          parseInt(res.createDemoUser.id),
          'null',
          'null',
          'null'
        );
      },
    }
  )
}
