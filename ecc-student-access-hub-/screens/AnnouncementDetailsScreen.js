/**
 * File: screens/AnnouncementDetailsScreen.js
 * Author(s): Leona Wade
 * Contribution: Displays the full details of a selected college announcement.
 */

import React, { useContext } from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { ThemeContext } from './ThemeContext';

export default function AnnouncementDetailsScreen({ route }) {
  const { colors } = useContext(ThemeContext);
  const { announcement } = route.params;

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={{ color: colors.primary, fontWeight: 'bold', marginBottom: 6 }}>
          {announcement.category}
        </Text>
        <Text style={[styles.heading, { color: colors.text }]}>{announcement.title}</Text>
        <Text style={[styles.date, { color: colors.subtext }]}>
          Published: {announcement.date}
        </Text>
        <Text style={[styles.body, { color: colors.text }]}>{announcement.body}</Text>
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
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  date: {
    fontSize: 14,
    marginBottom: 16,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
  },
});
