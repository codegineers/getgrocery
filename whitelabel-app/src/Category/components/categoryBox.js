import React from 'react';
import {ScrollView, Text} from 'react-native';
import {createFragmentContainer,graphql} from 'react-relay';

import CategoryItem from './categoryItem';

class CategoryBox extends React.Component {
  constructor() {
    super()
    this.goToSubCategory = this.goToSubCategory.bind(this)
  }
  render() {
    const categories = this.props.viewer.categories;
    return (
      <ScrollView style={{flex:1, marginTop:10}}>
        {this.renderCategories(categories)}
      </ScrollView>
    )
  }
  renderCategories(categories) {
    return categories.edges.map(category=>{
      return (
        <CategoryItem
        key={category.node.id}
        goToSubCategory={this.goToSubCategory}
        category={category.node} />
      )
    })
  }

  goToSubCategory(category) {
    this.props.navigator.push({
      screen: 'subCategory',
      title: category.name,
      passProps: {CategoryId: category.id}
    })
  }

}

export default CategoryBox;

module.exports = createFragmentContainer(
  CategoryBox,
  graphql`
    fragment categoryBox_viewer on viewer {
      categories {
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
