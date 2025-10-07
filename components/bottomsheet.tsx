import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import colors from '../constants/colors';

const BottomSheet = () => {
  return (
    <View style={styles.container}>
      <View style={styles.modalView}>
        <Text style={styles.text}>Transactions</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',

  },
  modalView: {
    backgroundColor: colors.gray700,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    
    padding: 35,
    height: '60%',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
     paddingBottom: 100,
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.white,
  },
});

export default BottomSheet;
