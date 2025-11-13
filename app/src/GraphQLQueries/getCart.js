import {graphql} from 'react-relay';

export default graphql`
  query getCartsQuery($UserId: ID, $status: [String], $first: Int) {
    viewer {
      ...cartBox_viewer
    }
  }
`
