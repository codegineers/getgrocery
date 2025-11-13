import React from 'react';
import {View, Text} from 'react-native';
import {QueryRenderer} from 'react-relay';
import {iconsMap} from '../app-icons';
import environment from '../../createRelayEnvironment';
import getSubCategoriesQuery from '../GraphQLQueries/getSubCategories';

import Loading from '../common/loading';
import SubCategoryBox from './components/subCategoryBox';

class SubCategory extends React.Component {
  constructor(props) {
    super(props);
    this.setButton();
    this.props.navigator.setOnNavigatorEvent(this.onNavigatorEvent.bind(this));
  }

  setButton() {
    this.props.navigator.setButtons({
      rightButtons: [{id:"search", icon: iconsMap['ios-search']}]
    });
  }

  onNavigatorEvent(event) {
    if(event.id=='search') {
      this.props.navigator.push({
        screen: "search",
        animationType: "fade",
        passProps: {Shop: this.props.shop}
      })
    }
  }

  render() {
    return (
      <QueryRenderer
        environment={environment}
        query={getSubCategoriesQuery}
        variables={{CategoryId: this.props.CategoryId, ShopId: this.props.shop.id}}
        render={({error, props}) => {
          if(props) {
            return (
              <SubCategoryBox
                shop={this.props.shop}
                navigator={this.props.navigator}
                viewer={props.viewer}
              />
            )
          }
          return <Loading animating={true} />
        }
      }/>
    )
  }
}

export default SubCategory;
