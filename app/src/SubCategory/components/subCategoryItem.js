import React from 'react';
import {View, Text} from 'react-native';
import {QueryRenderer, graphql} from 'react-relay';

import environment from '../../../createRelayEnvironment';
import getShopItems from '../../GraphQLQueries/getShopItems';

import Loading from '../../common/loading';
import Items from '../../Item/item';

const SubCategoryItem = ({navigator, subCategory, shop}) =>
  <QueryRenderer
    environment={environment}
    query={getShopItems}
    variables={{ShopId: shop.id, SubCategoryId:subCategory.id,first:20,after:0}}
    render={({error, props}) => {
      if(props) {
        return (
          <Items
          shop={shop}
          navigator={navigator}
          viewer={props.viewer}
          subCategory={subCategory} />
        )
      }
      return <Loading animating={true} />
    }
  }/>

export default SubCategoryItem;
