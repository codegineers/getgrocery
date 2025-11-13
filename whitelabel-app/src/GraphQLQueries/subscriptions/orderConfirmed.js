import {graphql} from 'react-relay';

export default graphql`
  subscription orderConfirmedSubscription($ShopId: ID) {
      orderConfirmed(ShopId: $ShopId) {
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
`;
