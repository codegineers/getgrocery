import {graphql} from 'react-relay';

export default graphql`
  mutation setNotificationIdMutation($input: userInput){
  setNotificationId(input: $input)
}
`
