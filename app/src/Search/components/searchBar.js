import React from 'react';
import {View, TouchableOpacity, Text} from 'react-native';
import {InputGroup, Input, Icon, Header, Item} from 'native-base';

const SearchBar = (props) =>
  <Header searchBar rounded>
    <Item>
      <Icon name='ios-search' style={{color:'gray', paddingRight:10}}/>
      <Input
        placeholderTextColor="gray"
        placeholder="Search Items..."
        value={props.searchText}
        autoFocus={true}
        returnKeyType={"search"}
        blurOnSubmit={true}
        onChangeText={(text)=>props.setValues(text)} />
    </Item>
    <TouchableOpacity style={{justifyContent:'center', marginLeft:10}}
      onPress={()=>props.goBack()}>
      <Text>Cancel</Text>
    </TouchableOpacity>
  </Header>

export default SearchBar;
