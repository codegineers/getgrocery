import {graphql} from 'react-relay';

export default graphql`
  query getShopsQuery($location: String, $first:Int) {
    viewer {
      id
      ...shopsBox_viewer
    }
  }
`
