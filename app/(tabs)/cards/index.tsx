import React, { useRef } from 'react'
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native'
import Transactions from '../../../components/card components/transactions'
import BankCard from '../../../components/card components/bankcard'
import { Modalize } from 'react-native-modalize'
import colors from '../../../constants/colors'

const CardsScreen = () => {
  const modalizeRef = useRef<Modalize>(null);
  
  const onOpen = () => {
    modalizeRef.current?.open();
  };

  return (
    <View style={styles.container}>
       <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollView}>
        <BankCard />

        <TouchableOpacity style={styles.transactionButton} onPress={onOpen}>
          <Text style={styles.transactionText}>View Transactions</Text>
        </TouchableOpacity>
      </ScrollView>

      <Modalize ref={modalizeRef} modalHeight={500}>
        <Transactions />
      </Modalize>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.gray800,
  },
  scrollView: {
    flex: 1,
    padding: 16,
  },
  transactionButton: {
    backgroundColor: colors.accentLight,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  transactionText: {
    color: colors.black,
    fontSize: 16,
    fontWeight: 'bold',
  },
})

export default CardsScreen
