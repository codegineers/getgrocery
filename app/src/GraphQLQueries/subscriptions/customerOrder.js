import {graphql} from 'react-relay';

export default graphql`
  subscription customerOrderSubscription($UserId: ID) {
    customerOrder(UserId: $UserId) {
      node {
        id
        orderedAt
        status
        reason
        shop {
          id
          name
          location
        }
      }
    }
  }
`
