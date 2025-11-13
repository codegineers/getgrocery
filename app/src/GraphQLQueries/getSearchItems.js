import {graphql} from 'react-relay';

export default graphql`
  query getSearchItemsQuery($ShopId: ID, $searchQuery: String){
    viewer {
      id
      ...searchItemsBox_viewer
    }
}
`
