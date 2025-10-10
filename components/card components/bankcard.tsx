import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { LinearGradient } from 'expo-linear-gradient'
import { Ionicons } from '@expo/vector-icons'
import colors from '../../constants/colors'

const BankCard = () => {
  return (
    <LinearGradient
      colors={colors.cardGradient1}
      style={styles.card}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.cardTop}>
        <Ionicons name="wifi" size={24} color="#fff" />
        <Text style={styles.cardType}>VISA</Text>
      </View>
      
      <View style={styles.cardMiddle}>
        <Text style={styles.cardNumber}>4562  1122  4594  7852</Text>
      </View>
      
      <View style={styles.cardBottom}>
        <View>
          <Text style={styles.cardLabel}>CARD HOLDER</Text>
          <Text style={styles.cardName}>John Doe</Text>
        </View>
        <View>
          <Text style={styles.cardLabel}>EXPIRES</Text>
          <Text style={styles.cardExpiry}>12/28</Text>
        </View>
      </View>
    </LinearGradient>
  )
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 24,
    marginTop: 16,
    marginBottom: 24,
    height: 200,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardType: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 1,
  },
  cardMiddle: {
    flex: 1,
    justifyContent: 'center',
  },
  cardNumber: {
    fontSize: 24,
    fontWeight: '500',
    color: '#fff',
    letterSpacing: 3,
  },
  cardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cardLabel: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 4,
    letterSpacing: 1,
  },
  cardName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  cardExpiry: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
})

export default BankCard
