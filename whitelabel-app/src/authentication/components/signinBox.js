import React, {Component} from 'react';
import {View, Text} from 'react-native';

import Input from '../../common/input';
import Button from '../../common/button';

class SignInBox extends Component {
  render() {
    return (
      <View style={{flex:1,margin:10}}>
        {/* <Inputs
          labels={["Mobile", "Mobile"]}
          states={props.states}
          types={["shopName", "mobile"]}
          setValues={props.setValues} /> */}

        <Button title="Login" method={props.goToLogin} />
      </View>
    )
  }
}

export default SignInBox;
