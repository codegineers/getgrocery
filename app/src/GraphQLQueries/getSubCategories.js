import {graphql} from 'react-relay';

export default graphql`
  query getSubCategoriesQuery($CategoryId: ID!, $ShopId: ID) {
    viewer {
      ...subCategoryBox_viewer
    }
  }
`
