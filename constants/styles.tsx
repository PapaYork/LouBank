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
    backgroundColor: colors.gray500,
    marginLeft: 20,
    marginRight: 20,
  },
  logo: {
    width: '50%',
    height: '70%',
    resizeMode: 'contain',
  },
  
  // Finance Card
  financeCardContainer: {
    marginVertical: 16,
  },
  financeScrollContent: {
    paddingHorizontal: 16,
    gap: 5,
  },
  financeCardWrapper: {
    backgroundColor: colors.gray700,
    borderRadius: 24,
    width: 120,
    height: 120,
    padding: 15,
    margin: 2,
    justifyContent: 'space-between',
  },
  financeCard: {
    width: 32,
    height: 35,
    borderRadius: 10,
    padding: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  financeCardHeader: {
    alignSelf: 'center',
  },
  financeAccountName: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: 'bold',
  },
    // Titles
  Title: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: 'bold',
    marginTop: 10,
  },
})
