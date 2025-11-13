import {graphql} from 'react-relay';

export default graphql`
  mutation orderConfirmationMutation($input: orderConfirmationInput) {
    orderConfirmation(input: $input) {
      edges {
        node {
          id
          status
          orderedAt
          user {
            id
            mobile
            deliveryAddress
          }
        }
      }
    }
  }
`
