import React from 'react';
import {View} from 'react-native';

import ListItem from './listItem';

class SettingsBox extends React.Component {
  render() {
    return (
      <View style={{flex:1}}>
        <ListItem title={"Account"} />
        <ListItem title={"Help"} />
      </View>
    )
  }
}

export default SettingsBox;
