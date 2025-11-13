import React from 'react';
import {QueryRenderer,graphql} from 'react-relay';

import environment from '../../createRelayEnvironment';
import getAllCategoriesQuery from '../GraphQLQueries/getAllCategories';

import CategoryBox from './components/categoryBox';

class Category extends React.Component {
  render() {
    return (
      <QueryRenderer
        environment={environment}
        query={graphql`
          query categoryQuery {
            viewer {
              ...categoryBox_viewer
            }
          }
        `}
        render={({error, props}) => {
          if(props) {
            return (
              <CategoryBox
              navigator={this.props.navigator}
              viewer={props.viewer} />
            )
          }
          return null
        }
      }/>
    )
  }
}

export default Category;
