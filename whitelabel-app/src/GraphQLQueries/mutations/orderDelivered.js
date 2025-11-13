import {graphql} from 'react-relay';

export default graphql`
  mutation orderDeliveredMutation($input: orderConfirmationInput) {
    orderDelivered(input: $input) {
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
