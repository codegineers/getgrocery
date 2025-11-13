import React from 'react';

import SettingsBox from './components/settingsBox';

import logoutMutation from './mutations/logout';

class Settings extends React.Component {
  static navigatorButtons = {
    rightButtons: [
      {
        title: 'Logout',
        id: 'logout'
      }
    ]
  }

  constructor(props){
    super(props);
    this.props.navigator.setOnNavigatorEvent(this.onNavigatorEvent.bind(this));
  }

  onNavigatorEvent(event) {
    if (event.id == 'logout') {
      logoutMutation(this.props.navigator)
    }
  }

  render() {
    return (
      <SettingsBox />
    )
  }
}

export default Settings;
