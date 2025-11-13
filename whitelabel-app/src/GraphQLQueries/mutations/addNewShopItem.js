import {graphql} from 'react-relay';

export default graphql`
  mutation addNewShopItemMutation($input: itemInput) {
    addNewShopItem (input: $input) {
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
