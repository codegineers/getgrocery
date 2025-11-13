import React from 'react';
import _ from 'underscore';
import {QueryRenderer} from 'react-relay';

import environment from '../../createRelayEnvironment';
import suggestedItemsQuery from '../GraphQLQueries/suggestedItems';

import SuggestedItems from './components/suggestedItems';
import addItemMutation from './mutations/addItemMutation';

let closeIcon;

class AddItem extends React.Component {
  static navigatorStyle = {
    navBarButtonFontSize:17
  };
  constructor(props) {
    super(props);
    this.state = {selectedItems: [], changed:''}
    this.selectedItems = [];
    this.props.navigator.setOnNavigatorEvent(this.onNavigatorEvent.bind(this));
    this.onSelectItem = this.onSelectItem.bind(this);
    this.onSubmit = this.onSubmit.bind(this);
  }

  onNavigatorEvent(event) {
    if (event.id == 'close') {
      this.props.navigator.dismissModal({})
    } else if(event.id == 'addItems') {
      addItemMutation(
        this.selectedItems,
        this.props.subCategoryId,
        this.props.viewerId,
        this.props.navigator
      )
    } else if(event.id == 'skip') {
      this.props.navigator.push({
        screen: 'addNewItem',
        title: 'Add Item',
        passProps: {subCategoryId:this.props.subCategoryId,
                    viewerId: this.props.viewerId}
        })
    }
  }

  componentDidMount() {
    this.shouldShowRightButton(this.selectedItems);
    this.setBackButton()
  }

  setBackButton() {
    this.props.navigator.setButtons({
      leftButtons: [
        {id: 'close', title:'Cancel'}
      ]
    })
  }

  checkIfTapped(item, selectedItems) {
    if(item.selected) {
      item.selected=false;
      selectedItems.pop(item);
    } else if (item.tapped) {
      item.tapped=false;
    } else {
      item.tapped = true;
    }
  }

  pushItem(item, selectedItems) {
    this.selectedItems.push({
      id: item.id,
      price: item.price
    });
  }

  onSubmit(item, selectedItems) {
    item.selected=true;
    item.tapped=false;
    this.pushItem(item, selectedItems);
    this.setState({changed:''});
    this.shouldShowRightButton(_.uniq(selectedItems))
  }

  shouldShowRightButton(selectedItems) {
    if(selectedItems.length>0) {
      this.props.navigator.setButtons({rightButtons: [
        {title: 'Done', id: 'addItems'}
      ]})
    } else {
      this.props.navigator.setButtons({rightButtons:[
        {
          title: "Skip",
          id: 'skip'
        }
      ]})
    }
  }

  onSelectItem(item,selectedItems) {
    this.checkIfTapped(item, selectedItems)
    this.setState({selectedItems: _.uniq(selectedItems)})
    this.shouldShowRightButton(_.uniq(selectedItems))
  }

  render() {
    return (
      <QueryRenderer
        query={suggestedItemsQuery}
        environment={environment}
        variables={{SubCategoryId: this.props.subCategoryId, ItemIds: this.props.ItemIds}}
        render={({error, props}) => {
          if(props) {
            return (
              <SuggestedItems
              selectedItems={this.selectedItems}
              onSelectItem={this.onSelectItem}
              viewer={props.viewer}
              onSubmit={this.onSubmit}
              />
            )
          }
          return null
        }
      }
    />
    )
  }

}

export default AddItem;
