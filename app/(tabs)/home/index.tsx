import { View, ScrollView, Text, TouchableOpacity } from 'react-native'
import React, { useRef } from 'react'
import { StyleSheet } from 'react-native'
import Homeheader from '../../../components/homescreen components/header'; 
import colors from '../../../constants/colors';
import AccountCards from '../../../components/homescreen components/cards';
import BottomSheet from '../../../components/homescreen components/bottomsheet';
import FinanceCard from '../../../components/homescreen components/finance';
import { globalStyle } from '../../../constants/styles';
import { Modalize } from 'react-native-modalize';

const HomeScreen = () => {

   const modalizeRef = useRef<Modalize>(null);

  const onOpen = () => {
    modalizeRef.current?.open();
  };

  return (
    <View style={style.container}>
      <Homeheader />
      <View style={globalStyle.separator} />
    <ScrollView 
        style={style.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <AccountCards />
        <View style={globalStyle.separator} />
        <FinanceCard />
        <View style={globalStyle.separator} />
     
      <TouchableOpacity onPress={onOpen}>
       <View style={style.Transactions}>
        <Text style={style.TransactionsText}>Transactions</Text>
       </View>
      </TouchableOpacity>
     </ScrollView>
     <Modalize ref={modalizeRef} modalHeight={500}>
        <BottomSheet />
     </Modalize>
    </View>
  )
}

const style = StyleSheet.create({
  container: {
    flex: 1,   
    backgroundColor: colors.gray800
  },
  scrollView: {
    flex: 1,
  },
  Transactions: {
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30,
  },
  TransactionsText: {
    color: colors.cardGradient4[1],
    fontSize: 16,
    fontWeight: 'bold',
  }
})

export default HomeScreen
