import React, {Component} from 'react';
import {View, Text, TextInput} from 'react-native';
import {Item, Label, Input, Icon, Button} from 'native-base';

import updateItemMutation from './mutations/updateItemMutation';
import deleteItemMutation from './mutations/deleteItemMutation';

class UpdateItem extends Component {
  static navigatorButtons = {
    leftButtons: [
      {title: 'Cancel', id: 'close'}
    ]
  }
  constructor(props) {
    super(props);
    this.state = {price: ''}
    this.props.navigator.setOnNavigatorEvent(this.onNavigatorEvent.bind(this));
  }

  onNavigatorEvent(event) {
    if (event.id == 'close') {
      this.props.navigator.dismissModal({})
    }
  }

  render() {
    return (
      <View style={{flex:1}}>
        <View style={{margin:20}}>
          <Item disabled floatingLabel>
            <Label>Item Name: </Label>
            <Input
            disabled
            value={this.props.item.name}
            onChangeText={text=>this.setValues(text, 'name')}
            />
          </Item>
          <Item floatingLabel style={{marginTop:15}}>
            <Label>Price</Label>
            <Input
            onChangeText={price=>this.setState({price: price})}
            />
          </Item>
        </View>
        <View style={{flexDirection:'row', justifyContent:'space-around'}}>
          <Button block success style={{flex:1,margin:2}}
            onPress={()=>updateItemMutation(this.props.item,this.state.price,this.props.viewerId, this.props.subCategoryId,this.props.navigator)}>
            <Text style={{color:'white'}}>Update</Text>
          </Button>
          <Button block danger style={{flex:1,margin:2}}
          onPress={()=>deleteItemMutation(this.props.item.id,this.props.viewerId, this.props.subCategoryId,this.props.navigator)}>
            <Text style={{color:'white'}}>Delete</Text>
          </Button>
        </View>
      </View>
    )
  }
}

export default UpdateItem;
