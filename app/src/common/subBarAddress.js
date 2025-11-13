import React from 'react';
import {TouchableOpacity, Text,View} from 'react-native';

import User from '../Realm/queries/user';
const user = new User();

const SubBarAddress = (props) =>
  <TouchableOpacity
    activeOpacity={1}
    onPress={()=>props.goToChangeAddress()}
    style={{alignItems:"center",backgroundColor:"#6ABD3C",borderBottomWidth:0.5,borderColor:"white"}}>
    <View style={{flexDirection:"row"}}>
      <Text style={{fontSize:16,color:"white"}}>Address:</Text>
      <Text style={{marginLeft:5,fontSize:15,marginTop:1,color:"white"}}>
        {user.getUser().length==0 || user.getStreet()=='null' ?
          " Not Selected":
          user.getFullLocation().length>30 ?
          user.getFullLocation().substring(0,30)+'...':
          user.getFullLocation()
        }
      </Text>
    </View>
  </TouchableOpacity>

export default SubBarAddress;
