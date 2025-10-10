import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Ionicons from '@expo/vector-icons/Ionicons';
import { globalStyle } from '../../constants/styles';
import colors from '../../constants/colors';

const Homeheader = () => {
  return (
    <SafeAreaView style = {styles.container}>
        <View style={styles.header}>
            <TouchableOpacity style={styles.icon}>
                <Ionicons name="person-circle-outline" size={45} color="white" /> 
            </TouchableOpacity>
            <Image source={require('../../app/assets/images/loubank-logo.png')} style={styles.logo} />
        </View>
        
        <View style={styles.balanceContainer}> 
            <Text style={globalStyle.Title}>Your Balance</Text>
        </View>

        <View style={styles.subheader}>
            <Text style={styles.amount}>$7,896</Text>
            <TouchableOpacity style={styles.searchIcon}>
                <Ionicons name="search" size={20} color="white" /> 
            </TouchableOpacity>
        </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({

    container:{
        backgroundColor: colors.gray800,
        paddingBottom: -15
    },
    
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        paddingVertical: 15,
        paddingHorizontal: 20,
    },
    
    icon: {
        position: 'absolute',
        left: 20,
    },

    logo: {
        width: 120,
        height: 45,
        resizeMode: 'contain',
    },

    balanceContainer: {
        marginBottom: 10,
        paddingHorizontal: 24,
    },

    balance: {
        fontSize: 14,
        color: 'white',
        opacity: 0.8,
    },
    
    subheader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 15,
        paddingHorizontal: 20,
        marginHorizontal: 20,
        borderRadius: 12,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
    },

    amount: {
        fontSize: 28,
        color: 'white',
        fontWeight: 'bold',
    },

    searchIcon: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },

})

export default Homeheader