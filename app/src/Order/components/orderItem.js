import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Moment from 'moment';

import styles from '../../Category/styles';
import orderStyles from '../../common/orderStyle';

const OrderItem = (props) =>
  <TouchableOpacity
    onPress={()=>props.goToOrderDetails(props.order.status,props.OrderId)}
    style={[styles.categoryItem, {backgroundColor:"white", padding:10}]}>
    <View>
      <Text>
        {Moment(new Date(props.order.orderedAt)).format('MMM DD YYYY, h:mm a')}
      </Text>
      <Text>{props.shop.name}</Text>
      <Text>{props.shop.location}</Text>
      {props.order.reason ?
        <Text style={{marginTop:2,color:"red"}}>{props.order.reason}</Text>:null
      }
    </View>
    <View style={{justifyContent:'center'}}>
      <Text style={[orderStyles[props.order.status],{fontSize:18,marginTop:5}]}>
        {props.order.status=='confirmed' ?
          "Waiting..." :
          props.order.status.charAt(0).toUpperCase() + props.order.status.slice(1)
        }
      </Text>
    </View>
  </TouchableOpacity>

export default OrderItem;
