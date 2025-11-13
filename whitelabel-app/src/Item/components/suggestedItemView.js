import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {CheckBox} from 'native-base';

import styles from '../../Category/styles';

const SuggestedItemView = (props) =>
  <TouchableOpacity
    onPress={()=>props.onSelectItem(props.item, props.selectedItems)}
    style={styles.categoryItem}>
    <View style={{flexDirection:'row',flex:1, justifyContent:'space-between'}}>
      <Text style={{fontSize:16}}>{props.item.name}</Text>
      <View style={{marginRight:5}}>
        <CheckBox checked={props.item.selected} />
      </View>
    </View>
  </TouchableOpacity>

export default SuggestedItemView;
