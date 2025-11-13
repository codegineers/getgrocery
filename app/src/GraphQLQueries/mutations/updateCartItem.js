import {graphql} from 'react-relay';

export default graphql`
  mutation updateCartItemMutation($input: cartInput) {
  updateCartItem(input: $input) {
    edges {
      node {
        id
        name
        price
        quantity
      }
    }
  }
}
`
