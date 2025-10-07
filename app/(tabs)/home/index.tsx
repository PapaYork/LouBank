import { View } from 'react-native'
import React from 'react'
import { StyleSheet } from 'react-native'
import BottomSheet from '../../../components/bottomsheet';

const HomeScreen = () => {
  return (
    <View style={style.container}>
      <BottomSheet />
    </View>
  )
}

const style = StyleSheet.create({
  container: {
    flex: 1,    
    backgroundColor: 'grey'
  }
})

export default HomeScreen
