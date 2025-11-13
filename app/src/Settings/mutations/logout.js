import {QueryRenderer, commitMutation, config} from 'react-relay';
import environment from '../../../createRelayEnvironment';

import StartApp from '../../../app';

import User from '../../Realm/queries/user';
const user = new User();

import mutation from '../../GraphQLQueries/mutations/logout';

export default function(navigator) {
  commitMutation(
    environment,
    {
      mutation,
      onCompleted: (res, errors) => {
        if(res.userLogout) {
          user.delete();
          new StartApp();
        }
      }
    }
  )
}
