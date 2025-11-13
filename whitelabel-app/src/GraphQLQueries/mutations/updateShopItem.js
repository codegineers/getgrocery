import {graphql} from 'react-relay';

export default graphql`
  mutation updateShopItemMutation($input: itemInput) {
    updateShopItem(input: $input) {
      edges {
        node {
          id
          name
          price
        }
      }
    }
  }
`
