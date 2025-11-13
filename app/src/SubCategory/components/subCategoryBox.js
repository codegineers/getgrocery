import React from 'react';
import {View, ScrollView, Platform} from 'react-native';
import {createFragmentContainer, graphql} from 'react-relay';

import AndroidView from './androidView';
import IosView from './iosView';

class SubCategoryBox extends React.Component {
  render() {
    const subCategories = this.props.viewer.subCategories;
    return (
      this.renderSubCatgories(subCategories)
    )
  }

  renderSubCatgories(subCategories) {
    if(Platform.OS=='ios') {
      return (
        <IosView
        subCategories={subCategories}
        navigator={this.props.navigator}
        shop={this.props.shop}/>
      )
    }
    return (
      <AndroidView subCategories={subCategories}
      navigator={this.props.navigator}
      shop={this.props.shop}/>
    )
  }
}

module.exports = createFragmentContainer(
  SubCategoryBox,
  graphql`
    fragment subCategoryBox_viewer on viewer {
      subCategories(CategoryId:$CategoryId, ShopId: $ShopId) {
        id
        name
      }
    }
  `
)
