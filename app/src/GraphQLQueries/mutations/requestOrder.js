import {graphql} from 'react-relay';

export default graphql`
  mutation requestOrderMutation($input: requestOrderInput) {
  requestOrder(input: $input) {
    edges {
      node {
        id
        name
        price
        quantity
        message
      }
    }
  }
}
`
