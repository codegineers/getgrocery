import {graphql} from 'react-relay';

export default graphql`
  query getCartQuery($UserId: ID, $OrderId: ID, $status:[String], $first: Int) {
    viewer {
      ...cartBox_viewer
    }
  }
`
