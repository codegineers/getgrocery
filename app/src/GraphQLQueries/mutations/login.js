import {graphql} from 'react-relay';

export default graphql`
  mutation loginMutation($input: userInput){
  userLogin(input: $input)	{
    id
    email
    mobile
  }
}
`
