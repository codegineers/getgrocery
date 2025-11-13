import {graphql} from 'react-relay';

export default graphql`
  query getShopItemsQuery($ShopId: ID, $SubCategoryId: ID, $first:Int){
    viewer {
      ...item_viewer
    }
}
`
