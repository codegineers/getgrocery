import {graphql} from 'react-relay';

export default graphql`
  query getSubCategoriesQuery($CategoryId: ID!) {
    viewer {
      ...subCategoryBox_viewer
    }
  }
`
