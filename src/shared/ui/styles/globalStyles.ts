import { StyleSheet } from 'react-native';
import { hp, wp } from '../../utils/responsive';
import { Colors } from '../../../app/constants/colors';

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.appBackground,
  },

  screenPadding: {
    paddingHorizontal: wp('4%'),
  },

  screenContainer: {
    flex: 1,
    paddingHorizontal: wp('4%'),
    backgroundColor: Colors.appBackground,
  },
  buttonContainer: {
    paddingBottom: hp(2),
    width: '100%',
  },
  btndivider: {
    marginTop: hp(4),
    marginBottom: wp(2),
    width: wp(100),
    marginLeft: -wp(4),
    backgroundColor:Colors.placeholder,
    height:hp(.05)
  },
  center:{
    flex:1,
    justifyContent:"center",
    alignItems:"center"
  }
});
