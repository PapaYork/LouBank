import React from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  StyleSheet, 
  Dimensions 
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.40;

export default function AccountCardsScroll() {
  const accounts = [
    {
      id: 1,
      accountType: 'Salary',
      balance: '$2,230',
      cardNumber: '6917',
      gradient: ['#667eea', '#764ba2'] as const,
    },
    {
      id: 2,
      accountType: 'Savings account',
      balance: '$5,566',
      cardNumber: '4652',
      gradient: ['#f093fb', '#f5576c'] as const,
    },
    {
      id: 3,
      accountType: 'Investment',
      balance: '$8,432',
      cardNumber: '3891',
      gradient: ['#4facfe', '#00f2fe'] as const,
    },
    {
      id: 4,
      accountType: 'Business',
      balance: '$12,890',
      cardNumber: '7234',
      gradient: ['#43e97b', '#38f9d7'] as const,
    },
  ];

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        decelerationRate="fast"
        pagingEnabled={false}
      >
        {accounts.map((account) => (
          <TouchableOpacity
            key={account.id}
            style={styles.cardWrapper}
            onPress={() => console.log('Card pressed:', account.id)}
          >
            <LinearGradient
              colors={account.gradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.card}
            >
              <View style={styles.cardHeader}>
                <Text style={styles.visaText}>VISA</Text>
                <Text style={styles.accountType}>{account.accountType}</Text>
              </View>
              <View>
                <Text style={styles.balance}>{account.balance}</Text>
                <Text style={styles.cardNumber}>**** {account.cardNumber}</Text>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },
  scrollContent: {
    paddingHorizontal: 16,
    gap: 16,
  },
  cardWrapper: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  card: {
    width: CARD_WIDTH,
    height: 160,
    borderRadius: 20,
    padding: 18,
    justifyContent: 'space-between',
  },
  cardHeader: {
    alignSelf: 'flex-start',
  },
  visaText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: 2,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  accountType: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '600',
    marginTop: 6,
  },
  balance: {
    fontSize: 24,
    fontWeight: '800',
    color: '#fff',
    marginTop: 8,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  cardNumber: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '600',
    marginTop: 4,
  },
});