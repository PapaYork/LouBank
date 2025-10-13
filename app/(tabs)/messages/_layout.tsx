import { Stack } from "expo-router";
import colors from '../../../constants/colors';
import { View, Image, TouchableOpacity, Text, StyleSheet } from "react-native";
import { Entypo, Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';

export default function MessageLayout() {
  return (
    <Stack>
        <Stack.Screen
        name="index"
        options={{
          title: 'Messages',
          headerLargeTitle: true,
          headerTitleStyle: {
            color: colors.white,
          },
          headerTransparent: true,
          headerBlurEffect: 'regular',
          headerStyle: {
            backgroundColor: colors.gray700,
          },
        }}
            />

      <Stack.Screen
        name="[id]"
        options={{
            title: '',
            headerBackVisible: true,
            
            headerTitle: () => (
              <View style={{
                flexDirection: 'column',
                width: 220,
                alignItems: 'center',
                gap: 10,
                paddingTop: 12,
              }}>
                <Image source={require('../../assets/images/newton.jpg')} style={styles.headerAvatar} />
                <Text style={styles.headerName}>
                  PEEKAY
                </Text>
              </View>
            ),
            headerRight: () => (
              <View style={{ paddingRight: -12 }}>
                <TouchableOpacity style={styles.iconCircle} accessibilityLabel="More options">
                  <Entypo name="dots-three-vertical" size={18} color={colors.white} />
                </TouchableOpacity>
              </View>
            ),
            headerStyle: {
              backgroundColor: colors.gray700,
            },
            
          }}
      />
    </Stack>
  )
}

const styles = StyleSheet.create({
  headerTitleContainer: {
    alignItems: 'center',
    width: 180,
  },
  indexHeader: {
    paddingTop: 12,
    alignItems: 'center',
  },
  indexHeaderTitle: {
    color: colors.white,
    fontSize: 20,
    fontWeight: '700',
  },
  headerAvatar: {
    width: 58,
    height: 58,
    borderRadius: 24,
    marginBottom: 4,
  },
  headerName: {
    color: colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
  },
})
