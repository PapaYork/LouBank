import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native'
import React, { useState } from 'react'
import { Ionicons } from '@expo/vector-icons'
import { LinearGradient } from 'expo-linear-gradient'
import { useRouter } from 'expo-router'
import colors from '../../constants/colors'

const Transactions = () => {
  const router = useRouter()
const Loan = [
  {
    id: 1,
    icon: 'card-outline',
    name: 'Account N° 3874825',
    expiry: 'Expires 12/22/2025',
    balance: '$ 78.92',
    rate: '3.5%'
  },
  // {
  //   id: 2,
  //   icon: 'card-outline',
  //   name: 'Account N° 4829561',
  //   expiry: 'Expires 06/15/2024',
  //   balance: '$ 156.45',
  //   rate: '4.2%'
  // },
];
const Currency = [
  {
    id: 1,
    icon: 'logo-usd',
    name: 'USD',
    buyPrice: '$ 78.92',
    sellPrice: '$ 78.92',
  },
  {
    id: 2,
    icon: 'logo-euro',
    name: 'EUR',
    buyPrice: '$ 78.92',
    sellPrice: '$ 78.92',
  },
];

const Metals = [
  {
    id: 3,
    icon: 'diamond-outline',
    name: 'Gold',
    buyPrice: '$ 78.92',
    sellPrice: '$ 78.92',
  },
  {
    id: 4,
    icon: 'diamond-outline',
    name: 'Silver',
    buyPrice: '$ 78.92',
    sellPrice: '$ 78.92',
  },
];

  const [loansOpen, setLoansOpen] = useState(false);
  const [currenciesOpen, setCurrenciesOpen] = useState(true);
  
return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      <View style={styles.section}>
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.headerLeft}
            onPress={() => setLoansOpen(!loansOpen)}
          >
            <Ionicons 
              name={loansOpen ? 'chevron-down' : 'chevron-forward'} 
              size={20} 
              color={colors.gray400} 
            />
            <Text style={styles.headerTitle}>CURRENT LOANS</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.addButton} onPress={() => router.push('/(tabs)/cards')}>
            <Ionicons name="add" size={20} color={colors.accentLight} />
          </TouchableOpacity>
        </View>

        {loansOpen && (
          <View style={styles.content}>
            {Loan.map((loan) => (
              <TouchableOpacity key={loan.id} style={styles.loanCard}>
                <LinearGradient
                  colors={colors.cardGradient1}
                  style={styles.loanIcon}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <Ionicons name="calendar-outline" size={24} color="#fff" />
                </LinearGradient>

                <View style={styles.loanInfo}>
                  <Text style={styles.loanAccount}>{loan.name}</Text>
                  <Text style={styles.loanExpiry}>{loan.expiry}</Text>
                </View>

                <View style={styles.loanAmount}>
                  <Text style={styles.loanAmountText}>{loan.balance}</Text>
                  <Text style={styles.loanRate}>Rate {loan.rate}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>

      <View style={styles.section}>
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.headerLeft}
            onPress={() => setCurrenciesOpen(!currenciesOpen)}
          >
            <Ionicons 
              name={currenciesOpen ? 'chevron-down' : 'chevron-forward'} 
              size={20} 
              color={colors.gray400} 
            />
            <Text style={styles.headerTitle}>CURRENCIES AND METALS</Text>
          </TouchableOpacity>
        </View>

        {currenciesOpen && (
          <View style={styles.content}>
            
            <View style={styles.headerRow}>
              <Text style={styles.subheading}>Currencies</Text>
              <View style={styles.currencyPrices}>
                <Text style={[styles.priceLabel, styles.headerLabel]}>Buy</Text>
                <Text style={[styles.priceLabel, styles.headerLabel]}>Sell</Text>
              </View>
            </View>

            {Currency.map((currency) => (
              <View key={currency.id} style={styles.currencyRow}>
                <View style={styles.currencyLeft}>
                  <LinearGradient
                    colors={colors.cardGradient2}
                    style={styles.currencyIcon}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    <Ionicons name={currency.icon as any} size={20} color="#fff" />
                  </LinearGradient>
                  <Text style={styles.currencyName}>{currency.name}</Text>
                </View>

                <View style={styles.currencyPrices}>
                  <Text style={styles.priceValue}>{currency.buyPrice}</Text>
                  <Text style={styles.priceValue}>{currency.sellPrice}</Text>
                </View>
              </View>
            ))}

            <View style={styles.headerRow}>
              <Text style={styles.subheading}>Metals</Text>
              <View style={styles.currencyPrices}>
                <Text style={[styles.priceLabel, styles.headerLabel]}>Buy</Text>
                <Text style={[styles.priceLabel, styles.headerLabel]}>Sell</Text>
              </View>
            </View>

            {Metals.map((metal) => (
              <View key={metal.id} style={styles.currencyRow}>
                <View style={styles.currencyLeft}>
                  <LinearGradient
                    colors={colors.cardGradient3}
                    style={styles.currencyIcon}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    <Ionicons name={metal.icon as any} size={20} color="#fff" />
                  </LinearGradient>
                  <Text style={styles.currencyName}>{metal.name}</Text>
                </View>

                <View style={styles.currencyPrices}>
                  <Text style={styles.priceValue}>{metal.buyPrice}</Text>
                  <Text style={styles.priceValue}>{metal.sellPrice}</Text>
                </View>
              </View>
            ))}
          </View>
        )}
      </View>

      <View style={styles.banner}>
        <LinearGradient
          colors={colors.cardGradient4}
          style={styles.bannerIcon}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Ionicons name="trending-up" size={20} color="#fff" />
        </LinearGradient>
        <View style={styles.bannerText}>
          <Text style={styles.bannerTitle}>Start investing now!</Text>
          <Text style={styles.bannerSubtitle}>
            Protected savings and investment plans
          </Text>
        </View>
        <TouchableOpacity>
          <Ionicons name="close" size={20} color={colors.gray400} />
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.gray800,
    padding: 16,
  },
  section: {
    marginBottom: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.gray400,
    letterSpacing: 0.5,
  },
  content: {
    marginTop: 8,
  },
  loanCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.gray700,
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
  },
  loanIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  loanInfo: {
    flex: 1,
  },
  loanAccount: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.white,
    marginBottom: 4,
  },
  loanExpiry: {
    fontSize: 12,
    color: colors.gray400,
  },
  loanAmount: {
    alignItems: 'flex-end',
  },
  loanAmountText: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.white,
    marginBottom: 2,
  },
  loanRate: {
    fontSize: 11,
    color: colors.gray400,
  },
  subheading: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.gray400,
    marginTop: 16,
    marginBottom: 12,
    textTransform: 'uppercase',
  },
  currencyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray700,
  },
  currencyLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  currencyIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  currencyName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.white,
  },
  currencyPrices: {
    flexDirection: 'row',
    gap: 24,
  },
  priceBox: {
    alignItems: 'flex-end',
  },
  priceLabel: {
    fontSize: 11,
    color: colors.gray400,
    marginBottom: 2,
  },
  priceValue: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.white,
    width: 60,
    textAlign: 'center',
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.gray700,
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
    gap: 12,
  },
  bannerIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bannerText: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.white,
    marginBottom: 2,
  },
  bannerSubtitle: {
    fontSize: 12,
    color: colors.gray400,
  },
  addButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  headerLabel: {
    width: 60,
    textAlign: 'center',
  },
});
export default Transactions
