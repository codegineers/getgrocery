import {graphql} from 'react-relay';

export default graphql`
  subscription shopStatusSubscription{
    shopStatus {
      node {
        id
        name
        location
        minOrder
        deliveryTime
        status
      }
    }
  }
`
