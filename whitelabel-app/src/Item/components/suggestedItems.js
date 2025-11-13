import React from 'react';
import {View, Text, ScrollView} from 'react-native';
import KeyboardSpacer from 'react-native-keyboard-spacer';
import {createFragmentContainer, graphql} from 'react-relay';

import SuggestedItemsBox from './suggestedItemsBox';

class SuggestedItems extends React.Component {

  constructor(props) {
    super(props);
    this.state={items: [], changed: ''}
    this.setPrice = this.setPrice.bind(this)
  }

  componentWillMount() {
    let items = [];
    this.props.viewer.items.edges.map(item=>{
      items.push({
        id: item.node.id,
        name: item.node.name,
        selected: false,
        tapped: false,
        price: ''
      })
    })
    this.setState({items:items});
  }

  setPrice(price, item) {
    item.price = price;
    this.setState({changed: ''});
  }

  render() {
    return (
      <View style={{marginTop:10, flex:1}}>
        <ScrollView containerStyle={{flex:1}}>
          {this.renderSuggestedItem()}
        </ScrollView>
        <KeyboardSpacer />
      </View>
    )
  }

  renderSuggestedItem() {
    if(this.state.items.length==0) {
      return <Text style={{margin:10}}>No items to suggest</Text>
    }

    return this.state.items.map(item=>{
      return (
        <SuggestedItemsBox
        key={item.id}
        onSelectItem={this.props.onSelectItem}
        selectedItems={this.props.selectedItems}
        item={item}
        setPrice={this.setPrice}
        onSubmit={this.props.onSubmit}
        />
      )
    })
  }
}

module.exports = createFragmentContainer(
  SuggestedItems,
  graphql`
    fragment suggestedItems_viewer on viewer {
      items(SubCategoryId:$SubCategoryId, ItemIds: $ItemIds) {
        edges {
          node {
            id
            name
          }
        }
      }
    }
  `
)
