import { View, Text, TouchableHighlight, Image, StyleSheet } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'
import colors from '../../constants/colors'
import { format } from 'date-fns'
import { LinearGradient } from 'expo-linear-gradient'
import { Ionicons } from '@expo/vector-icons'

interface ChatrowProps {
  id: string
  from: string
  date: string
  img: string
  msg: string
  read: boolean
  unreadCount: number
}

const Chatrow: React.FC<ChatrowProps> = ({ from, msg, date, img, read, unreadCount }) => {
  const id = from
  let dateLabel = ''
  try {
    const d = date ? new Date(date) : undefined
    if (d && !isNaN(d.getTime())) dateLabel = format(d, 'dd MMM')
  } catch (e) {
    dateLabel = ''
  }

  return (
    <Link href={`/(tabs)/messages/${id}`} asChild>
      <TouchableHighlight
        activeOpacity={0.6}
        underlayColor={colors.gray700}
        style={styles.touchable}
        accessibilityRole="button"
        accessibilityLabel={`Open chat with ${from}`}
      >
        <View style={styles.container}>
          <Image source={{ uri: img }} style={styles.avatar} />
          <View style={styles.content}>
            <View style={styles.headerRow}>
              <Text style={styles.name} numberOfLines={1} ellipsizeMode="tail">
                {from}
              </Text>
              <View style={styles.rightHeader}>
                {read ? (
                  <Ionicons name="checkmark-done" size={16} color={colors.gray400} />
                ) : (
                  <Ionicons name="checkmark" size={16} color={colors.gray600} />
                )}
                <Text style={styles.date}>{dateLabel}</Text>
              </View>
            </View>

            <View style={styles.messageWrap}>
              <Text style={styles.message} numberOfLines={1} ellipsizeMode="tail">
                {msg}
              </Text>
              <LinearGradient
                colors={['transparent', colors.gray700]}
                style={styles.fade}
                pointerEvents="none"
              />
            </View>
          </View>
        </View>
      </TouchableHighlight>
    </Link>
  )
}

export default Chatrow

const styles = StyleSheet.create({
  touchable: {
    width: '100%',
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    gap: 12,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.white,
    flex: 1,
    marginRight: 8,
  },
  rightHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  date: {
    color: colors.gray300,
    fontSize: 12,
    marginLeft: 8,
  },
  message: {
    color: colors.gray300,
    fontSize: 14,
  },
  messageWrap: {
    position: 'relative',
    justifyContent: 'center',
  },
  fade: {
    position: 'absolute',
    right: -6,
    top: 0,
    bottom: 0,
    width: 60,
  },
})