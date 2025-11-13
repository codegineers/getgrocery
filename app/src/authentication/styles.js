import {StyleSheet, Platform} from 'react-native';

module.exports = StyleSheet.create({
  buttons: {
    marginTop: 20,
    backgroundColor: '#FC5A3D'
  },
  disabledButton: {
    marginTop: 20
  },
  errors: {
    fontSize: 18,
    color: 'red',
  },
  buttonText: {
    fontSize: 18,
    fontFamily: (Platform.OS === 'ios' ) ? 'Gill Sans' :'sans-serif-light',
    color: 'white'
  },
  buttons: {
    justifyContent:'center',
    flexDirection:'row',
    padding:10,
    width:250,
    marginTop:8,
    borderRadius:10,
    backgroundColor:'#EC430C',
  }
})
