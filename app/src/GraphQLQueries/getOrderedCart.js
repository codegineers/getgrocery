import {graphql} from 'react-relay';

export default graphql`
  query getOrderedCartQuery(
    $UserId: ID, $status: [String], $OrderId: ID, $first: Int
  ) {
    viewer {
      ...orderedItemBox_viewer
    }
  }
`
