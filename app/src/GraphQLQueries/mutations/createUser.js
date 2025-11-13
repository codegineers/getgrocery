import {graphql} from 'react-relay';

export default graphql`
  mutation createUserMutation($input: userInput){
  createUser(input: $input)	{
    id
    email
    mobile
    password
  }
}
`
