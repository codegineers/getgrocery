import React from 'react';
import {View} from 'react-native';
import {Item, Input, Icon} from 'native-base';

import styles from '../../common/styles';

const SearchBarAndroid = (props) =>
    <View style={[styles.searchBar]}>
      <Item>
          <Icon name='md-arrow-back'
          style={styles.backIcon}
          onPress={props.goBack} />
          <Input
            onFocus={()=>props.navigator.toggleTabs({to:'hidden'})}
            onBlur={()=>props.navigator.toggleTabs({to:'shown'})}
            style={styles.searchInput}
            placeholderTextColor="gray"
            placeholder="Search item..."
            value={props.searchText}
            autoFocus={true}
            returnKeyType={"search"}
            blurOnSubmit={true}
            onChangeText={(text)=>props.setValues(text)} />
      </Item>
    </View>

export default SearchBarAndroid;
