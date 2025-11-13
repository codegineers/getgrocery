import {graphql} from 'react-relay';

export default graphql`
  mutation deleteCartMutation($input: cartInput) {
    deleteCart(input: $input) {
      edges {
        node {
          id
        }
      }
    }
  }
`
