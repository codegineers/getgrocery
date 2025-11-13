import React from 'react';
import {ScrollView, FlatList} from 'react-native';
import SubCategoryItem from './subCategoryItem';
import keyExtractor from '../../common/getKeys';

const IosView = (props) =>
  <ScrollView style={{flex:1, backgroundColor:"#f1f1f1"}}>
      <FlatList
      data={props.subCategories.slice(0,40)}
      keyExtractor={keyExtractor}
      renderItem={({item}) =>
        <SubCategoryItem
        navigator={props.navigator}
        shop={props.shop}
        subCategory={item} />
        }
      />
  </ScrollView>

export default IosView;
