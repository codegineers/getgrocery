import {StyleSheet, Platform} from 'react-native';

export default StyleSheet.create({
  listView: {
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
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
  itemPrice: {
    fontSize:13,
    marginTop:4,
    color:"#6ABD3C"
  },
  quantityButtons: {
    fontSize:27,
    color:"#EC430C"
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
    color:"#EC430C"
  },
  cartConfirmButton: {
    flex:1,alignItems:'center'
  },
  spaceBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  rejected: {
    backgroundColor:"red"
  },
  delivered: {
    backgroundColor: "#2E7DBB"
  },
  accepted: {
    backgroundColor: "#F9B20A"
  },
  confirmed: {
    backgroundColor:"#6ABD3C"
  },
  searchBar: {
    backgroundColor:'white',
    borderRadius:2
  },
  backIcon: {
    marginTop: 7,
    marginLeft:7,
    color:'gray'
  },
  searchInput: {
    color:'black',
    marginTop:10,
    marginLeft: 15,
    fontSize:18,
    fontFamily:'sans-serif-light'
  },
})
