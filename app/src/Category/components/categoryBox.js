import React from 'react';
import {View, ScrollView, FlatList,Text} from 'react-native';
import {observer} from 'mobx-react';
import {createFragmentContainer,graphql} from 'react-relay';

import WarningBar from '../../common/warningBar';
import shopStatus from '../../common/shopStatus';
import CategoryItem from './categoryItem';

@observer
class CategoryBox extends React.Component {
  render() {
    const categories = this.props.viewer.categories;
    return (
      <View>
        {!this.props.store.shopStatus[0] ?
          <WarningBar message={"Shop Is Closed"} />:null
        }
        <ScrollView style={{backgroundColor:"#f1f1f1"}}>
          {this.renderCategories(categories)}
        </ScrollView>
      </View>
    )
  }

  renderCategories(categories) {
    return (
      <FlatList
      data={categories.edges}
      keyExtractor={this.keyExtractor}
      renderItem={({item}) =>
      <CategoryItem
      shop={this.props.shop}
      goToSubCategory={this.props.goToSubCategory}
      category={item.node} />
    }
    />
    )
  }

  keyExtractor = (item,index) => item.node.id;

}

module.exports = createFragmentContainer(
  CategoryBox,
  graphql`
    fragment categoryBox_viewer on viewer {
      categories(shopId: $shopId) {
        edges {
          node {
            id
            name
            image
          }
        }
      }
    }
  `
)
