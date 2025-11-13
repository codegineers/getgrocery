import React, {Component} from 'react';
import {View, Text, ScrollView,Platform, FlatList,ActivityIndicator} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {createFragmentContainer, graphql} from 'react-relay';

import SingleItem from './singleItem';
import SubCategoryViewIOS from './subCategoryViewIOS';
import AndroidView from '../../Search/components/searchItem';

class ItemBox extends Component {
  render() {
    const shopItems = this.props.viewer;
      return (
        <View style={{flex:1,margin:4}}>
          {Platform.OS=='ios' ?
            <View>
              <SubCategoryViewIOS
                goToSellAllItems={this.props.goToSellAllItems}
                subCategory={this.props.subCategory} />
              {this.renderItems(shopItems)}
            </View>:
            this.renderItems(shopItems)
          }
        </View>
      )
  }

  renderItems(shopItems) {
    if(shopItems.length == 0)
      return <Text>No Items</Text>;

    if(Platform.OS=='ios') {
      return (
        <FlatList
          data={shopItems}
          extraData={this.props}
          horizontal={true}
          ListFooterComponent={this.renderFooter}
          keyExtractor={this.keyExtractor}
          onEndReached={this.props.loadMore}
          onEndReachedThreshold={1}
          renderItem={({item}) =>
          <SingleItem
          item={item}
          subCategory={this.props.subCategory}
          onItemPress={this.props.onItemPress}
          onQuantityChange={this.props.onQuantityChange}
          navigator={this.props.navigator}
          />
        }
        />
      )
    }
    return (
      <FlatList
      data={shopItems}
      extraData={this.props}
      ListFooterComponent={this.renderFooter}
      keyExtractor={this.keyExtractor}
      onEndReached={this.props.loadMore}
      onEndReachedThreshold={1}
      renderItem={({item}) => {
        return <AndroidView
        item={item}
        subCategory={this.props.subCategory}
        addItemToCart={this.props.addItemToCart}
        setQuantityNull={this.props.setQuantityNull}
        onQuantityChange={this.props.onQuantityChange} />
        }
      }
      />
    )
  }

  renderFooter = () => {
    if (!this.props.loading) return null;

    return (
      <View style={{marginTop: 20}}>
        <ActivityIndicator animating size="large" />
      </View>
    );
  };

  keyExtractor = (item,index) => item.id;

}

export default ItemBox;
