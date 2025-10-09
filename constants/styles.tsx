import { StyleSheet } from 'react-native'
import colors from './colors'

export const globalStyle = StyleSheet.create({

    signInButton: {
    backgroundColor: colors.accentLight,
    borderRadius: 50,
    width: '100%',
    padding: 18,
    alignItems: 'center',
    marginBottom: 20,
  },
  signInText: {
    color: 'black',
    fontSize: 18,
    fontWeight: 'bold',
    // textTransform: "uppercase",
  },
   signUpButton: {
    backgroundColor: colors.gray600,
    borderRadius: 50,
    width: '100%',
    padding: 18,
    alignItems: 'center',
    marginBottom: 20,
  },
  signUpText: {
    color: colors.white,
    fontSize: 16,

    // textTransform: "uppercase",
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.gray700,
    marginLeft: 50
  },
  logo: {
    width: '50%',
    height: '70%',
    resizeMode: 'contain',
  },
})
