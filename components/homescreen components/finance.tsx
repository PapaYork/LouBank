import React from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { globalStyle } from '../../constants/styles';
import colors from '../../constants/colors';
import { Ionicons } from '@expo/vector-icons';

const FinanceCard = () => {
  const accounts = [
    {
      id: 1,
      accountName: 'My Bonuses',
      icon: 'star-outline',
      gradient: colors.cardGradient1,
    },
    {
      id: 2,
      accountName: 'My Budget',
      icon: 'wallet-outline',
      gradient: colors.cardGradient2,
    },
    {
      id: 3,
      accountName: 'Finance Analysis',
      icon: 'analytics-outline',
      gradient: colors.cardGradient3,
    },
    {
      id: 4,
      accountName: 'Savings',
      icon: 'cash-outline',
      gradient: colors.cardGradient4,
    },
  ];

  return (
    <View style={globalStyle.financeCardContainer}>
      <Text style={[globalStyle.Title, { textAlign: 'left', paddingHorizontal: 24, marginBottom: 10 }]}>Finance</Text>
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
            onPress={() => console.log('Card pressed:', account.accountName)}
          >
            <LinearGradient
              colors={account.gradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={globalStyle.financeCard}
            >
              <Ionicons name={account.icon as any} size={15} color="white" style={globalStyle.financeCardHeader}/>
            </LinearGradient>
            <View>
              <Text style={[globalStyle.financeAccountName, { textAlign: 'left' }]}>{account.accountName}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

export default FinanceCard