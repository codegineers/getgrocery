import React, {Component} from 'react';
import {View, Text, ScrollView,Image} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {createPaginationContainer, graphql} from 'react-relay';

import ItemBox from './components/itemBox';
import addCartItemMutation from './mutations/addCartItem';

class Item extends Component {
  constructor() {
    super();
    this.state={shopItems:[], changed:'', loading:false}
    this.onItemPress = this.onItemPress.bind(this);
    this.onQuantityChange = this.onQuantityChange.bind(this);
    this.addItemToCart = this.addItemToCart.bind(this);
    this.setQuantityNull = this.setQuantityNull.bind(this);
    this.goToSellAllItems = this.goToSellAllItems.bind(this);
    this.loadMore = this.loadMore.bind(this);
    this.setItems = this.setItems.bind(this);
    this.setLoading = this.setLoading.bind(this);
  }

  componentWillMount() {
    this.setItems(this.props.viewer);
  }

  componentWillReceiveProps(nextProps) {
    let viewer = this.props.viewer.shopItems;
    if(viewer.edges.length!=nextProps.viewer.shopItems.edges.length) {
      this.setItems(nextProps.viewer);
    }
  }

  setItems(viewer) {
    let shopItems = [];
    viewer.shopItems.edges.map(shopItem=>{
      shopItems.push({
        id: shopItem.node.id,
        name: shopItem.node.name,
        price: shopItem.node.price,
        imageUrl: shopItem.node.imageUrl,
        quantity: 0,
        clicked: false
      })
    });

    this.setState({shopItems})
  }

  render() {
    return (
      <ItemBox
        subCategory={this.props.subCategory}
        viewer={this.state.shopItems}
        addItemToCart={this.addItemToCart}
        onQuantityChange={this.onQuantityChange}
        setQuantityNull={this.setQuantityNull}
        onItemPress={this.onItemPress}
        goToSellAllItems={this.goToSellAllItems}
        loadMore={this.loadMore}
        loading={this.state.loading}
      />
    )
  }

  async setLoading(bool) {
    await this.setState({loading:bool})
  }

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

  onItemPress(item, addToCart) {
    if(addToCart) {
      item.clicked=false;
      this.setState({changed:''})
      this.addItemToCart(item);
      return;
    }

    if(item.clicked) {
      item.clicked=false;
      this.setState({changed:''})
      return;
    }

    item.clicked=true;
    this.setState({changed:''})
  }

  addItemToCart(item) {
    addCartItemMutation(
      item,
      this.props.viewer.id,
      this.props.shop.id,
      this.props.navigator
    )
  }

  goToSellAllItems() {
    this.props.navigator.push({
      screen: 'allItems',
      title: "All Items",
      passProps: {
        viewerId: this.props.viewer.id,
        items:this.state.shopItems,
        ShopId: this.props.shop.id,
        loadMore: this.loadMore
      }
    })
  }

  loadMore() {
    if (!this.props.relay.hasMore() || this.props.relay.isLoading()) {
      return;
    }
    this.setLoading(true);
    this.props.relay.loadMore(20);
    setTimeout(() => {
      this.setLoading(false);
    },1000)
  }

}

module.exports = createPaginationContainer(
  Item,
  graphql`
    fragment item_viewer on viewer
    {
      id,
      shopItems(first:$first,after:$after,ShopId:$ShopId,SubCategoryId:$SubCategoryId)
      @connection(key: "item_shopItems", filters:["ShopId","SubCategoryId"]) {
        edges {
          node {
            id
            name
            price
            imageUrl
          }
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  `,
  {
    direction: "forward",
    getVariables(props, args, fragmentVariables) {
      return {
        first: args.count,
        after: args.cursor,
        ShopId:fragmentVariables.ShopId,
        SubCategoryId:fragmentVariables.SubCategoryId
      }
    },
    query: graphql`
      query itemPaginationQuery(
        $first: Int
        $after: Int
        $ShopId:ID
        $SubCategoryId:ID
      ) {
        viewer {
          ...item_viewer
        }
      }
    `
  }
)
