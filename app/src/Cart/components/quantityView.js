import React from 'react';
import {View,ScrollView, Text} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

import styles from '../../common/styles';
import fontStyles from '../../common/fontStyles';

const QuantityView = (props) =>
  <View>
    <Text style={fontStyles(17,'500',15)}>Quantity</Text>
    <View style={styles.quantityView}>
      <Icon
        onPress={()=>props.onQuantityChange()}
        name="ios-remove-circle"
        style={styles.quantityIcons}/>
      <View style={{justifyContent:'center'}}>
        <Text style={{fontSize:16}}>{props.quantity}</Text>
      </View>
      <Icon
        onPress={()=>props.onQuantityChange('increase')}
        name="ios-add-circle"
        style={styles.quantityIcons} />
    </View>
  </View>

export default QuantityView;
