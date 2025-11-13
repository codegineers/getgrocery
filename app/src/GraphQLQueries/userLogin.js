import {graphql} from 'react-relay';

export default graphql`
  query userLoginQuery($email: String) {
    viewer {
      userLogin(email: $email) {
        id
        email
        mobile
      }
    }
  }
`
