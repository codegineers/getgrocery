import React from 'react';
import {View, Text} from 'react-native';
import data from '../area.json';

import AreaBlockList from './components/areaBlockList';
// import Area from './components/area';

class AreaModal extends React.Component {
  static navigatorButtons = {
    leftButtons: [
      {
        title: 'Cancel',
        id: 'close'
      }
    ]
  }
  constructor(props) {
    super(props);
    this.state = {
      data: data
    }
    this.renderLocations = this.renderLocations.bind(this);
    this.props.navigator.setOnNavigatorEvent(this.onNavigatorEvent.bind(this));
  }

  onNavigatorEvent(event) {
    if(event.id=='close') {
      this.props.navigator.dismissModal({})
    }
  }

  render() {
    return (
      <View style={{flex:1, backgroundColor:"white"}}>
        {this.renderLocations()}
      </View>
    )
  }

  renderLocations() {
    return this.state.data.locations.map(location=>{
      return (
        <View>
          {/* <Area area={location.area} /> */}
          {this.renderBlocks(location.blocks)}
        </View>
      )
    })
  }

  renderBlocks(blocks)  {
    return blocks.map(block=>{
      return <AreaBlockList
            block={block}
            setValues={this.setValues.bind(this)} />
    })
  }

  setValues(block) {
    this.props.setValues(block, 'area')
    this.props.navigator.dismissModal({})
  }
}

export default AreaModal;
