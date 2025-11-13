import {graphql} from 'react-relay';

export default graphql`
  query getAllCategoriesQuery {
    viewer {
      ...categoryBox_viewer
    }
  }
`
