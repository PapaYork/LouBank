import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import React, { useState } from 'react'
import { ScrollView } from 'react-native-gesture-handler'
import colors from '../../constants/colors'
import { globalStyle } from '../../constants/styles'

const ChatDialogues = () => {
  const [activeFilter, setActiveFilter] = useState('actions')
  const filters = ['actions', 'channels', 'postcards']

  return (
    <View style={{ backgroundColor: colors.gray800}}>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.filterContainer}
        contentContainerStyle={styles.filterContent}
      >
        {filters.map((filter) => (
          <TouchableOpacity
            key={filter}
            onPress={() => setActiveFilter(filter)}
            style={[
              styles.filterButton,
              activeFilter === filter && styles.filterButtonActive
            ]}
          >
            <Text style={[
              styles.filterText,
              activeFilter === filter && styles.filterTextActive
            ]}>
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <View style={globalStyle.separator} />
    </View>
  )
}

const styles = StyleSheet.create({
  filterContainer: {
    maxHeight: 50,
    paddingVertical: 8,
  },
  filterContent: {
    paddingHorizontal: 16,
    gap: 14,
  },
  filterButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.gray600,
  },
  filterButtonActive: {
    backgroundColor: colors.accent,
  },
  filterText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.white,
  },
  filterTextActive: {
    color: colors.black,
  },
})

export default ChatDialogues
