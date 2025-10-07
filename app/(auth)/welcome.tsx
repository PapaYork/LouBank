import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { globalStyle } from '../../constants/styles'
import { Link } from 'expo-router'

const FirstScreen = () => {
  return (
    <View style={styles.container}>
      <Image source={require('../assets/images/loubank-logo.png')} style={styles.logo} />
      <Link href="/(auth)/login" asChild>
      <TouchableOpacity style={globalStyle.signInButton}>
        <Text style={globalStyle.signInText}>Log In</Text>
      </TouchableOpacity>
      </Link>
      <Link href="/(auth)/signup" replace asChild>
      <TouchableOpacity style={globalStyle.signUpButton}>
        <Text style={globalStyle.signUpText}>Become a client of the Bank</Text>
      </TouchableOpacity>
      </Link>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'flex-start',
    alignItems: 'center',
    backgroundColor: '#252424ff'
  },
  logo: {
    width: '100%',
    height: '70%',
    resizeMode: 'contain',
    marginBottom: -150,
  },
})

export default FirstScreen