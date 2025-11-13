import React from 'react';
import {createFragmentContainer} from 'react-relay';
import {ScrollView, Text, FlatList} from 'react-native';

import addCartItemMutation from '../../Item/mutations/addCartItem';
import SearchItem from './searchItem';

class SearchItemsBox extends React.Component {

  constructor() {
    super();
    this.state = {items: [], changed:''}
    this.onQuantityChange = this.onQuantityChange.bind(this);
    this.setQuantityNull = this.setQuantityNull.bind(this);
    this.addItemToCart = this.addItemToCart.bind(this);
  }

  componentWillMount() {
    let items = [];
    if(!this.props.viewer.searchItems) {return;}
    this.props.viewer.searchItems.edges.map(item=>{
      items.push({
        id: item.node.id,
        name: item.node.name,
        price: item.node.price,
        imageUrl: item.node.imageUrl,
        quantity: 0
      })
    })
    this.setState({items})
  }

  render() {
    return (
      <ScrollView style={{flex:1,backgroundColor:"#f1f1f1"}}>
        {this.renderSearchItems(this.state.items)}
      </ScrollView>
    )
  }

  renderSearchItems(searchItems) {
    if(searchItems.length<1) {return <Text>No Items Found</Text>}

    return (
      <FlatList
        data={searchItems}
        extraData={this.state}
        keyExtractor={this.keyExtractor}
        renderItem={({item}) =>
          <SearchItem
          item={item}
          viewerId={this.props.viewerId}
          onQuantityChange={this.onQuantityChange}
          setQuantityNull={this.setQuantityNull}
          addItemToCart={this.addItemToCart}
        />
        }
      />
    )
  }

  keyExtractor = (item,index) => item.id;

  onQuantityChange(item, type) {
    if(!type && item.quantity==0) {return}

    if(type=='increase') {
      item.quantity++;
      this.setState({changed:''})
      return;
    }

    item.quantity--;
    this.setState({changed:''})
  }

  setQuantityNull(item) {
    item.quantity = 0;
    this.setState({changed:''})
  }

  addItemToCart(item, viewerId) {
    addCartItemMutation(
      item,
      viewerId,
      this.props.Shop.id,
      this.props.navigator
    )
  }

}

module.exports = createFragmentContainer(
  SearchItemsBox,
  graphql`
    fragment searchItemsBox_viewer on viewer {
      searchItems(ShopId:$ShopId, searchQuery:$searchQuery) {
        edges {
          node {
            id
            name
            price
            imageUrl
          }
        }
      }
    }
  `
)
