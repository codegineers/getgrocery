import {graphql} from 'react-relay';

export default graphql`
  mutation addCartItemMutation($input: cartInput) {
  addCartItem(input: $input)  {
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
