import { View, Text, StyleSheet, TouchableOpacity, Vibration, Animated } from 'react-native'
import React, { useState, useEffect, useRef } from 'react'
import colors from '../../constants/colors'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'

const Login = () => {
  const [passcode, setPasscode] = useState('')
  const [error, setError] = useState(false)
  const router = useRouter()
  const shakeAnimation = useRef(new Animated.Value(0)).current
  const PASSCODE_LENGTH = 4

  useEffect(() => {
    if (passcode.length === PASSCODE_LENGTH) {
      validatePasscode()
    }
  }, [passcode])

  const shakeError = () => {
    Animated.sequence([
      Animated.timing(shakeAnimation, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnimation, { toValue: -10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnimation, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnimation, { toValue: 0, duration: 50, useNativeDriver: true })
    ]).start()
  }

  const validatePasscode = () => {
    if (passcode === '1234') {
      console.log('Passcode correct!')
      router.push('/(tabs)/home')
    } else {
      setError(true)
      Vibration.vibrate(500)
      shakeError()
      setTimeout(() => {
        setPasscode('')
        setError(false)
      }, 1000)
    }
  }

  const handleNumberPress = (num: string) => {
    if (passcode.length < PASSCODE_LENGTH) {
      setPasscode(passcode + num)
    }
  }

  const handleBackspace = () => {
    setPasscode(passcode.slice(0, -1))
  }

  const renderDots = () => {
    return (
      <Animated.View 
        style={[
          styles.dotsContainer,
          { transform: [{ translateX: shakeAnimation }] }
        ]}
      >
        {[...Array(PASSCODE_LENGTH)].map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              passcode.length > index && styles.dotFilled,
              error && styles.dotError
            ]}
          />
        ))}
      </Animated.View>
    )
  }

  const NumberButton = ({ number }: { number: string }) => (
    <TouchableOpacity
      style={styles.numberButton}
      onPress={() => handleNumberPress(number)}
      activeOpacity={0.7}
    >
      <Text style={styles.numberText}>{number}</Text>
    </TouchableOpacity>
  )

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Enter Passcode</Text>
      </View>

      {renderDots()}

      <View style={styles.keypad}>
        <View style={styles.row}>
          <NumberButton number="1" />
          <NumberButton number="2" />
          <NumberButton number="3" />
        </View>
        <View style={styles.row}>
          <NumberButton number="4" />
          <NumberButton number="5" />
          <NumberButton number="6" />
        </View>
        <View style={styles.row}>
          <NumberButton number="7" />
          <NumberButton number="8" />
          <NumberButton number="9" />
        </View>
        <View style={styles.row}>
          <View style={styles.numberButton} />
          <NumberButton number="0" />
          <TouchableOpacity
            style={styles.numberButton}
            onPress={handleBackspace}
            activeOpacity={0.7}
          >
            <Text style={styles.backspaceText}>⌫</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.optionButton}>
          <Text style={styles.optionText}>Use Email</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#252424ff',
    paddingHorizontal: 20
  },
  header: {
    alignItems: 'center',
    marginTop: 60,
    marginBottom: 40
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.white,
    marginBottom: 8
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 60,
    gap: 20
  },
  dot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.gray500,
    backgroundColor: 'transparent'
  },
  dotFilled: {
    backgroundColor: colors.accentLight,
    borderColor: colors.accentLight
  },
  dotError: {
    backgroundColor: colors.error,
    borderColor: colors.error
  },
  keypad: {
    flex: 1,
    justifyContent: 'center',
    maxHeight: 450
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20
  },
  numberButton: {
    width: 75,
    height: 75,
    borderRadius: 37.5,
    backgroundColor: colors.gray600,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.gray700
  },
  numberText: {
    fontSize: 28,
    color: colors.white,
    fontWeight: '400'
  },
  backspaceText: {
    fontSize: 28,
    color: colors.white
  },
  footer: {
    alignItems: 'center',
    paddingBottom: 20
  },
  forgotButton: {
    paddingVertical: 15
  },
  optionText: {
    color: colors.accentLight,
    fontSize: 16,
    fontWeight: '600'
  },
  optionButton: {
    paddingVertical: 15
  },
})

export default Login
