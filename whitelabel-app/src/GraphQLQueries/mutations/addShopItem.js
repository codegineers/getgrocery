import {graphql} from 'react-relay';

export default graphql`
  mutation addShopItemMutation($input: itemsInput) {
    shopItem(input: $input) {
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
