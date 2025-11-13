import {graphql} from 'react-relay';

export default graphql`
  mutation addShopMutation($input: shopInput) {
  addShop(input: $input){
    id
    name
    location
    mobile
  }
}
`
