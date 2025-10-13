import { View, Text, Animated } from 'react-native'
import React from 'react'
import chats from '../../assets/data/chats.json'
import { globalStyle } from '../../../constants/styles'
import Chatrow from '../../../components/messages components/Chatrow'

const Message = () => {
  return (
    <Animated.FlatList
    data={chats}
    keyExtractor={(item) => item.id}
    renderItem={({ item }) => <Chatrow {...item}/>}
    contentContainerStyle={{ paddingBottom: 40 }}
    ItemSeparatorComponent={() => (
        <View style={[globalStyle.separator, { marginLeft: 90 } ] } />
    )}
   />
  )
}

export default Message