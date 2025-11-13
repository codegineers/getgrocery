import {StyleSheet} from 'react-native';

export default StyleSheet.create({
  listView: {
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
    margin:10,
    padding:5,
    borderBottomWidth:0.3,
  },
  reasonList: {
    flexDirection:'row',
    margin:10,
    padding:5,
    borderBottomWidth:0.3,
  },
  itemView: {
    margin:10,
    padding:5,
    borderRadius:8,
    backgroundColor:'white'
  },
  quantityButtons: {
    fontSize:25,
    color:"#007aff"
  },
  quantityView: {
    flexDirection:'row',
    justifyContent:'space-between',
    margin:15,
    backgroundColor:'#fafafa',
    padding:5
  },
  quantityIcons: {
    fontSize:25,
    color:'rgb(0,122,255)'
  },
  cartConfirmButton: {
    flex:1,alignItems:'center'
  },
  spaceBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  spaceAround: {
    flexDirection: 'row',
    justifyContent: 'space-around'
  }
})
