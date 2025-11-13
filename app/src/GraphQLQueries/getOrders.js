import {graphql} from 'react-relay';

export default graphql`
  query getOrdersQuery($UserId: ID, $first: Int) {
    viewer {
      ...ordersBox_viewer
    }
  }
`
