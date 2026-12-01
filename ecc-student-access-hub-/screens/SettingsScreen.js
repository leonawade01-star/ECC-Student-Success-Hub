/**
 * File: screens/SettingsScreen.js
 * Author(s): Earl Miller
 * Contribution: Settings screen with Dark Mode Switch, Notification permission control, and About section.
 */

import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  Switch,
  Pressable,
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
} from 'react-native';
import * as Notifications from 'expo-notifications';
import { ThemeContext } from './ThemeContext';

export default function SettingsScreen() {
  const { darkMode, toggleDarkMode, colors } = useContext(ThemeContext);
  const [notifStatus, setNotifStatus] = useState('Not Checked');

  const requestNotificationPermission = async () => {
    try {
      if (Platform.OS === 'android') {
        await Notifications.setNotificationChannelAsync('reminders', {
          name: 'Academic Reminders',
          importance: Notifications.AndroidImportance.DEFAULT,
        });
      }

      const permission = await Notifications.requestPermissionsAsync();
      if (permission.granted) {
        setNotifStatus('Enabled');
        Alert.alert('Permission Granted', 'Notifications are enabled for ECC Student Success Hub.');
      } else {
        setNotifStatus('Denied');
        Alert.alert('Permission Required', 'Notifications are disabled. Enable them in device settings.');
      }
    } catch (error) {
      setNotifStatus('Unavailable on Web');
      Alert.alert('Info', 'Notification permissions work natively on Android devices.');
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>

      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Appearance</Text>
        <View style={styles.row}>
          <Text style={[styles.label, { color: colors.text }]}>
            Dark Mode: {darkMode ? 'ON' : 'OFF'}
          </Text>
          <Switch
            value={darkMode}
            onValueChange={toggleDarkMode}
            trackColor={{ false: 'gray', true: colors.primary }}
            thumbColor={darkMode ? 'gold' : 'white'}
            accessibilityLabel="Toggle Dark Mode"
          />
        </View>
      </View>

      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Notifications</Text>
        <Text style={[styles.subtext, { color: colors.subtext, marginBottom: 12 }]}>
          Status: {notifStatus}
        </Text>
        <Pressable
          style={[styles.button, { backgroundColor: colors.primary }]}
          onPress={requestNotificationPermission}
        >
          <Text style={styles.buttonText}>Configure Notification Permission</Text>
        </Pressable>
      </View>

      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>About</Text>
        <Text style={[styles.appName, { color: colors.text }]}>
          ECC Student Success Hub (v1.0)
        </Text>
        <Text style={[styles.subtext, { color: colors.subtext, marginTop: 6 }]}>
          Built for Excelsior Community College (CSYS2101 - Introduction to Mobile
          Application Development).
        </Text>
        <Text style={[styles.subtext, { color: colors.subtext, marginTop: 8 }]}>
          Authors: [Insert Group Member Names Here]
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  card: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    fontSize: 16,
  },
  subtext: {
    fontSize: 14,
    lineHeight: 20,
  },
  appName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  button: {
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
});
