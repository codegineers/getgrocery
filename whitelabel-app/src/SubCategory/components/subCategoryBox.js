import React from 'react';
import {ScrollView, Text} from 'react-native';
import {createFragmentContainer, graphql} from 'react-relay';

import SubCategoryItem from './subCategoryItem';

class SubCategoryBox extends React.Component {
  render() {
    const subCategories = this.props.viewer.subCategories;
    return (
      <ScrollView style={{flex:1}}>
        {this.renderSubCatgories(subCategories)}
      </ScrollView>
    )
  }
  renderSubCatgories(subCategories) {
    return subCategories.map(subCategory=>{
      return (
        <SubCategoryItem
        navigator={this.props.navigator}
        key={subCategory.id}
        subCategory={subCategory} />
      )
    })
  }
}

module.exports = createFragmentContainer(
  SubCategoryBox,
  graphql`
    fragment subCategoryBox_viewer on viewer {
      subCategories(CategoryId:$CategoryId) {
        id
        name
      }
    }
  `
)
