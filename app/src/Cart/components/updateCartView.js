import React from 'react';
import {View} from 'react-native';

import styles from '../../common/styles';
import fontStyles from '../../common/fontStyles';
import ItemName from './itemName';
import QuantityView from './quantityView';
import PriceView from './priceView';
import Button from '../../common/button';

const UpdateCartView = (props) =>
  <View style={{flex:1,backgroundColor:"white"}}>
    <ItemName
    fontStyles={fontStyles(18, '500',15)}
    name={props.item.name}/>
    <PriceView title={"Price:"}
    total={props.item.price}
    fontStyles={fontStyles(18,'400',15)}
    />
    <QuantityView
    onQuantityChange={props.onQuantityChange}
    quantity={props.quantity}
    />
    <PriceView
    title={"Total:"}
    fontStyles={fontStyles(18, '500', 15)}
    total={props.item.price*props.quantity}
    />
    <View style={styles.cartConfirmButton}>
      <Button
      title={props.quantity==0 ? "Remove from Cart" : "Update Quantity"}
      method={props.onUpdateCart}
      type={props.item} />
    </View>
  </View>

export default UpdateCartView;
