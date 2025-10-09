import React from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { globalStyle } from '../constants/styles';
import colors from '../constants/colors';

const FinanceCard = () => {
  const accounts = [
    {
      id: 1,
      accountName: 'My Bonuses',
      gradient: colors.cardGradient1,
    },
    {
      id: 2,
      cardName: 'My Budget',
      gradient: colors.cardGradient2,
    },
    {
      id: 3,
      accountType: 'Finance Analysis',
      gradient: colors.cardGradient3,
    },
    {
      id: 4,
      accountType: 'Savings',
      gradient: colors.cardGradient4,
    },
  ];

  return (
    <View style={globalStyle.financeCardContainer}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={globalStyle.financeScrollContent}
        decelerationRate="fast"
        pagingEnabled={false}
      >
        {accounts.map((account) => (
          <TouchableOpacity
            key={account.id}
            style={globalStyle.financeCardWrapper}
            onPress={() => console.log('Card pressed:', account.id)}
          >
            <LinearGradient
              colors={account.gradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={globalStyle.financeCard}
            >
              <View>
                <Text style={globalStyle.financeAccountName}>{account.accountName}</Text>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

export default FinanceCard