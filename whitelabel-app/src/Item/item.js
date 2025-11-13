import React, {Component} from 'react';
import {View, Text, ScrollView,Image} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {createFragmentContainer, graphql} from 'react-relay';

import SingleItem from './components/singleItem';

class Item extends Component {
  render() {
    return (
      <View style={{margin:10}}>
        <View style={{flexDirection:'row', justifyContent:'space-between'}}>
          <Text style={{fontSize:17,fontWeight:'500'}}>
            {this.props.subCategory.name}
          </Text>
          <Icon name="ios-add-circle-outline"
          style={{fontSize:25, color:'#0e7afe'}}
          onPress={()=>this.props.navigator.showModal({
            screen: 'addItem',
            title: 'Suggested',
            passProps: {
              subCategoryId: this.props.subCategory.id,
              ItemIds: this.props.viewer.shopItems.edges.map(item=>item.node.id),
              viewerId:this.props.viewer.id
            }
          })}/>
        </View>
        <ScrollView
          horizontal={true}
          style={{marginTop:5}}
          showsHorizontalScrollIndicator={false}>
          {this.renderItems(this.props.viewer.shopItems)}
        </ScrollView>
      </View>
    )
  }

  renderItems(shopItems) {
    if(shopItems.edges.length == 0)
      return <Text>No Items</Text>;
    return shopItems.edges.map(item=>{
      return (
        <SingleItem
        item={item.node}
        key={item.node.id}
        subCategoryId={this.props.subCategory.id}
        viewerId={this.props.viewer.id}
        navigator={this.props.navigator}
        />
      )
    })
  }
}

module.exports = createFragmentContainer(
  Item,
  graphql`
    fragment item_viewer on viewer {
      id,
      shopItems(first:$first,ShopId:$ShopId,SubCategoryId:$SubCategoryId) @connection(key: "item_shopItems", filters:["ShopId","SubCategoryId"]) {
        edges {
          node {
            id
            name
            price
          }
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  `
)
