import React from 'react';
import {Platform} from 'react-native';
import Geolocation from 'react-native-geolocation-service';

import requestOrder from '../Cart/mutations/requestOrder';
import {AlertMessage} from '../common/alert';
import {leftButtons, doneButton } from '../common/customButtons';
import getCurrentLocation from '../common/getCurrentLocation';
import HomeBox from './components/homeBox';
import User from '../Realm/queries/user';
const user = new User();

class Home extends React.Component {

  constructor(props) {
    super(props);
    let currentUser = user.getUser()[0];
    this.state = {
      mobile: currentUser.mobile=='null' ? '':currentUser.mobile,
      area:currentUser.area=='null' ? 'Fb Area Block 05' : currentUser.area,
      street: currentUser.street=='null' ? '' : currentUser.street
    };

    this.setButtons();
    this.props.navigator.setOnNavigatorEvent(this.onNavigatorEvent.bind(this));
    this.onDone = this.onDone.bind(this);
    this.onCurrentLocation = this.onCurrentLocation.bind(this);
    this.setValues = this.setValues.bind(this);
  }

  setButtons() {
    this.props.navigator.setButtons({
      leftButtons:leftButtons('close','title','Cancel'),
      rightButtons: doneButton()
    });
  }

  onNavigatorEvent(event) {
    if(event.id=='close') {
      this.props.navigator.dismissModal();
    }
    if(event.id=="done") {
      this.onDone();
    }
  }

  async setValues(value, type) {
    await this.setState({[type]: value});
  }

  render() {
    return (
      <HomeBox
      {...this.state}
      setValues={this.setValues}
      navigator={this.props.navigator}
      method={this.onCurrentLocation}
      />
    )
  }

   onCurrentLocation() {
     Geolocation.getCurrentPosition(
       async (position) => {
         let results = await getCurrentLocation(position);
         let street = results[0].formatted_address.replace(', Karachi, Pakistan','');
         let area = results[2].formatted_address.replace(', Karachi, Pakistan','');

         this.setValues(street,'street');
         this.setValues(area,'area');
         user.checkLocation(this.state.street, this.state.area, user)
       },
       (error) => {
          AlertMessage("Please make sure your location is turned on and you have allowed permission in the settings.")
       },
       { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
     );
  }

  onDone() {
    if(!this.state.street) {AlertMessage("Street Address Required"); return;}
    if(!this.state.mobile) {AlertMessage("Mobile Number Required"); return;}
    if(this.checkMobile()) {AlertMessage("Invalid Number"); return;}

    user.update(this.state.mobile, this.state.street, this.state.area);
    if(this.props.requestOrder) {
      requestOrder(this.props.item, this.props.navigator);
    }

    this.props.navigator.dismissModal();
  }

  checkMobile() {
    if(this.state.mobile.length!=11)
      return true;

    return false;
  }

}

export default Home;
