import {graphql} from 'react-relay';

export default graphql`
  query getOrdersQuery($ShopId: ID, $first: Int) {
    viewer {
      ...ordersBox_viewer
    }
  }
`
