import React from 'react'
import { View, Text, StyleSheet } from 'react-native'
import ChatDialogues from '../../../components/messages components/chatdialogue'
import colors from '../../../constants/colors'
import { globalStyle } from '../../../constants/styles'
import Message from './message'


const MessageScreen = () => {
  return (
    <View style={style.container}>
        <ChatDialogues />
        <View style={globalStyle.separator} />
        <Message />
    </View>
  )
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.gray800,
    marginTop: 165
  },
})

export default MessageScreen
