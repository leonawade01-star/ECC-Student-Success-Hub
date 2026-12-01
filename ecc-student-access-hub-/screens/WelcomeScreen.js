/**
 * File: screens/WelcomeScreen.js
 * Author(s): Brandon Beswick
 * Contribution: Displays app name, purpose, entrance animation, and Get Started button.
 */

import React, { useEffect, useRef, useContext } from 'react';
import { View, Text, Pressable, Animated, StyleSheet } from 'react-native';
import { ThemeContext } from './ThemeContext';

export default function WelcomeScreen({ navigation }) {
  const { colors } = useContext(ThemeContext);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const animateButton = (newSize) => {
    Animated.spring(scaleAnim, {
      toValue: newSize,
      friction: 4,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.primary }]}>
      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        <Text style={styles.college}>EXCELSIOR COMMUNITY COLLEGE</Text>
        <Text style={styles.heading}>ECC Student Success Hub</Text>
        <Text style={styles.purpose}>
          Read official college announcements, organize your academic tasks,
          and manage your student app settings in one place.
        </Text>

        <Animated.View style={{ transform: [{ scale: scaleAnim }], width: '100%' }}>
          <Pressable
            style={styles.button}
            onPressIn={() => animateButton(0.95)}
            onPressOut={() => animateButton(1)}
            onPress={() => navigation.replace('Dashboard')}
            accessibilityLabel="Get Started and open Dashboard"
          >
            <Text style={styles.buttonText}>Get Started</Text>
          </Pressable>
        </Animated.View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 25,
  },
  content: {
    alignItems: 'center',
  },
  college: {
    color: '#FFD700',
    fontWeight: 'bold',
    fontSize: 13,
    marginBottom: 10,
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 15,
  },
  purpose: {
    fontSize: 16,
    color: '#E8F0FE',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#FFD700',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#002B5B',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
