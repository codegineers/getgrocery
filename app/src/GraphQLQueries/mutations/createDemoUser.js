import {graphql} from 'react-relay';

export default graphql`
  mutation createDemoUserMutation($input: userInput) {
  createDemoUser(input: $input) {
    id
    email
    mobile
    notificationId
  }
}
`
