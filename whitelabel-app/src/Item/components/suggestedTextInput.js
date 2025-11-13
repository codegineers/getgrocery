import React from 'react';
import {View, Text, TextInput} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

import styles from '../../Category/styles';

const SuggestedTextInput = (props) =>
  <View style={styles.categoryItem}>
      <TextInput
      style={{flex:1}}
      placeholder={"Enter Price " + props.item.name}
      onChangeText={(text)=>props.setPrice(text, props.item)}
      />
      {props.item.price ?
        <Icon name="ios-add"
        onPress={()=>props.onSubmit(props.item, props.selectedItems)}
        style={{fontSize:30}}/> :
        <Icon name="ios-close"
        style={{fontSize:30}}
        onPress={()=>props.onSelectItem(props.item, props.selectedItems)}
        />
      }
  </View>

export default SuggestedTextInput;
