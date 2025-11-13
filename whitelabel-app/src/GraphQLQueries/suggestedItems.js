import {graphql} from 'react-relay';

export default graphql`
  query suggestedItemsQuery($SubCategoryId: ID, $ItemIds: [ID]) {
    viewer {
      ...suggestedItems_viewer
    }
}
`
