import {graphql} from 'react-relay';

export default graphql`
  mutation deleteCartItemMutation($input: cartInput) {
  deleteCartItem(input: $input) {
    deletedId
  }
}
`
