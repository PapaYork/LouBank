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
  
  // Finance Card Styles
  financeCardContainer: {
    marginVertical: 16,
  },
  financeScrollContent: {
    paddingHorizontal: 16,
    gap: 16,
  },
  financeCardWrapper: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  financeCard: {
    width: 160,
    height: 90,
    borderRadius: 20,
    padding: 18,
    justifyContent: 'space-between',
  },
  financeCardHeader: {
    alignSelf: 'flex-start',
  },
  financeAccountName: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '600',
    marginTop: 6,
  },
})
