import {graphql} from 'react-relay';

export default graphql`
  mutation deleteShopItemMutation($input: itemInput) {
    deleteShopItem(input: $input) {
      deletedId
    }
  }
`
