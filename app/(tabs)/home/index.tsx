import { View, ScrollView } from 'react-native'
import React from 'react'
import { StyleSheet } from 'react-native'
import BottomSheet from '../../../components/bottomsheet';
import Homeheader from '../../../components/header'; 
import colors from '../../../constants/colors';
import AccountCards from '../../../components/cards';
import FinanceCard from '../../../components/finance';
import { globalStyle } from '../../../constants/styles';


const HomeScreen = () => {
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
      </ScrollView>
      
       {/* <BottomSheet /> */}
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
  }
})

export default HomeScreen
