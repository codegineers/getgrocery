import {QueryRenderer, commitMutation, config} from 'react-relay';
import environment from '../../../createRelayEnvironment';
import {Answers} from 'react-native-fabric';

import mutation from '../../GraphQLQueries/mutations/setNotificationId';

export default async(UserId, notificationId) => {
  const variables = {
    input: {
      UserId,
      notificationId
    }
  };
  commitMutation(
    environment,
    {
      mutation,
      variables,
    }
  )
}
