import React from 'react';

import SuggestedTextInput from './suggestedTextInput';
import SuggestedItemView from './suggestedItemView';


const SuggestedItemsBox = (props) =>
  props.item.tapped ?
    <SuggestedTextInput
    onSelectItem={props.onSelectItem}
    selectedItems={props.selectedItems}
    item={props.item}
    setPrice={props.setPrice}
    onSubmit={props.onSubmit}
    />
    :
    <SuggestedItemView
    onSelectItem={props.onSelectItem}
    selectedItems={props.selectedItems}
    item={props.item}
    />


export default SuggestedItemsBox;
