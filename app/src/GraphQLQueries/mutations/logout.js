import {graphql} from 'react-relay';

export default graphql`
  mutation logoutMutation {
  userLogout {
    id
    email
  }
}
`
