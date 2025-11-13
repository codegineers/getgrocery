import React from 'react';
import {View, Text} from 'react-native';

import styles from '../../common/styles';
import fontStyles from '../../common/fontStyles';

const DeliveryAddress = (props) =>
  <View style={styles.spaceBetween}>
    <Text style={fontStyles(16, '500', 10)}>{props.title}</Text>
    <View style={{flex:1,justifyContent:"flex-end", flexDirection:"row"}}>
      <Text style={fontStyles(16, '500', 10)}>
        {props.info=='null' || props.info=='null null'? "Not Provided" : props.info}
      </Text>
    </View>
  </View>

export default DeliveryAddress;
