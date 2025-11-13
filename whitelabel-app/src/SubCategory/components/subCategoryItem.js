import React from 'react';
import {View, Text} from 'react-native';
import {QueryRenderer, graphql} from 'react-relay';

import Shop from '../../Realm/queries/shop';
const shop = new Shop();
import environment from '../../../createRelayEnvironment';
import getShopItems from '../../GraphQLQueries/getShopItems';

import Items from '../../Item/item';

const SubCategoryItem = ({navigator, subCategory}) =>
  <QueryRenderer
    environment={environment}
    query={getShopItems}
    variables={{ShopId: shop.getShop()[0].id, SubCategoryId:subCategory.id,first:20}}
    render={({error, props}) => {
      console.log(error)
      if(props) {
        return (
          <Items
          navigator={navigator}
          viewer={props.viewer}
          subCategory={subCategory} />
        )
      }
      return <Text>No items found</Text>
    }
  }/>

export default SubCategoryItem;
