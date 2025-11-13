import React from 'react';
import {View, Text} from 'react-native';
import {QueryRenderer} from 'react-relay';

import environment from '../../createRelayEnvironment';
import getSubCategoriesQuery from '../GraphQLQueries/getSubCategories';

import SubCategoryBox from './components/subCategoryBox';

class SubCategory extends React.Component {
  render() {
    return (
      <QueryRenderer
        environment={environment}
        query={getSubCategoriesQuery}
        variables={{CategoryId: this.props.CategoryId}}
        render={({error, props}) => {
          if(props) {
            return (
              <SubCategoryBox
                navigator={this.props.navigator}
                viewer={props.viewer}
              />
            )
          }
          return null
        }
      }/>
    )
  }
}

export default SubCategory;
