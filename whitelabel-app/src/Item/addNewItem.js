import React, {Component} from 'react';
import {View, Text, TextInput} from 'react-native';
import {Item, Input, Label} from 'native-base';

import newItemMutation from './mutations/newItemMutation';

class AddNewItem extends Component {
  constructor(props) {
    super(props);
    this.state = {name:'' , price: ''}
    this.props.navigator.setOnNavigatorEvent(this.onNavigatorEvent.bind(this));
    this.setValues = this.setValues.bind(this);
  }

  onNavigatorEvent(event) {
    if(event.id=='add') {
      newItemMutation(
        this.state.name,
        this.state.price,
        this.props.subCategoryId,
        this.props.viewerId,
        this.props.navigator
      )
    }
  }

  async setValues(value, type) {
    await this.setState({[type]: value});
    this.shouldShowRightButton(this.state.name, this.state.price)
  }

  shouldShowRightButton(name, price) {
    if(this.state.name && this.state.price) {
      this.props.navigator.setButtons({
        rightButtons:[
          {
            title: 'Add',
            id: 'add'
          }
        ]
      })
    } else {
      this.props.navigator.setButtons({rightButtons:[]})
    }
  }

  render() {
    return (
      <View style={{margin:15}}>
        <Item floatingLabel>
          <Label>Item Name</Label>
          <Input
          onChangeText={text=>this.setValues(text, 'name')}
          />
        </Item>
        <Item floatingLabel style={{marginTop:15}}>
          <Label>Price</Label>
          <Input
          onChangeText={price=>this.setValues(price, 'price')}
          />
        </Item>
      </View>
    )
  }

}

export default AddNewItem;
