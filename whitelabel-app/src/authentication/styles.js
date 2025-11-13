import {StyleSheet, Platform} from 'react-native';

module.exports = StyleSheet.create({
  container: {
    flex:1,
    backgroundColor: '#D3D3D3'
  },
  content: {
    justifyContent:'center',
    alignItems:'center',
    margin: 30
  },
  segment: {
   marginBottom: 10,
 },
  inputStyle: {
    margin: 15,
    borderColor: '#FC5A3D'
  },
  text: {
    fontSize: 16,
    paddingTop: 30,
    color: 'gray'
  },
  textFont: {
    fontFamily: (Platform.OS === 'ios' ) ? 'Gill Sans' : 'sans-serif-light',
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
    fontWeight:'500',
    fontFamily: (Platform.OS === 'ios' ) ? 'Gill Sans' :'sans-serif-light',
    color: 'white'
  },
  disabledButton: {
    fontSize: 18,
    fontWeight:'500',
    fontFamily: (Platform.OS === 'ios' ) ? 'Gill Sans' :'sans-serif-light',
    color: 'gray'
  },
  buttons: {
    padding:15,
    margin:30,
    borderRadius:20,
    backgroundColor:'orange',
  }
})
