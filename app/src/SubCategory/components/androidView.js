import React from 'react';
import ScrollableTabView, {ScrollableTabBar} from 'react-native-scrollable-tab-view-master';
import {View, Text, FlatList} from 'react-native';
import SubCategoryItem from './subCategoryItem';

const AndroidView = (props) =>
  <View style={{flex:1, backgroundColor:"#f1f1f1"}}>
    <ScrollableTabView
    tabBarBackgroundColor={"white"}
    tabBarActiveTextColor={'#6ABD3C'}
    tabBarTextStyle={{fontSize:14}}
    tabBarUnderlineStyle={{backgroundColor:'#6ABD3C',height:1.5}}
    renderTabBar={() => <ScrollableTabBar />} >
      {props.subCategories.map(subCategory=>{
        return (
          <SubCategoryItem
          navigator={props.navigator}
          key={subCategory.id}
          shop={props.shop}
          tabLabel={subCategory.name}
          subCategory={subCategory} />
        )
      })}
    </ScrollableTabView>
  </View>

export default AndroidView;
