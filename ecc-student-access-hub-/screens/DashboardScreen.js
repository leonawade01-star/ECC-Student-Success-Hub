/**
 * File: screens/DashboardScreen.js
 * Author(s): Jade-Ashley Brown
 * Contribution: Displays greeting, incomplete task count, next 3 tasks, and 3 recent announcements.
 */

import React, { useContext } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { ThemeContext } from './ThemeContext';

export default function DashboardScreen({
  navigation,
  tasks,
  announcements,
  loadingAnnouncements,
}) {
  const { colors } = useContext(ThemeContext);

  const incompleteTasks = tasks.filter((task) => !task.completed);
  const nextThreeTasks = incompleteTasks.slice(0, 3);
  const recentThreeAnnouncements = announcements.slice(0, 3);

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.topRow}>
        <View>
          <Text style={[styles.heading, { color: colors.text }]}>
            Welcome, ECC Student!
          </Text>
          <Text style={[styles.subtext, { color: colors.subtext }]}>
            Excelsior Community College
          </Text>
        </View>

        <Pressable
          style={[styles.settingsBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
          onPress={() => navigation.navigate('Settings')}
          accessibilityLabel="Open Settings"
        >
          <Text style={{ color: colors.primary, fontWeight: 'bold' }}>Settings</Text>
        </Pressable>
      </View>

      {/* Incomplete Tasks Counter Card */}
      <View style={[styles.summaryCard, { backgroundColor: colors.primary }]}>
        <Text style={styles.countNumber}>{incompleteTasks.length}</Text>
        <View style={{ flex: 1 }}>
          <Text style={styles.summaryTitle}>Incomplete Tasks</Text>
          <Text style={styles.summarySub}>Keep track of your upcoming coursework</Text>
        </View>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Next 3 Tasks</Text>
        <Pressable onPress={() => navigation.navigate('TaskPlanner')}>
          <Text style={{ color: colors.primary, fontWeight: 'bold' }}>View All Tasks</Text>
        </Pressable>
      </View>

      {nextThreeTasks.length === 0 ? (
        <Text style={[styles.subtext, { color: colors.subtext, marginBottom: 15 }]}>
          No incomplete tasks!
        </Text>
      ) : (
        nextThreeTasks.map((task) => (
          <View
            key={task.id}
            style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
          >
            <Text style={[styles.cardTitle, { color: colors.text }]}>{task.title}</Text>
            <Text style={[styles.subtext, { color: colors.subtext }]}>
              {task.course} • Due: {task.dueDate} • {task.priority}
            </Text>
          </View>
        ))
      )}

      <View style={[styles.sectionHeader, { marginTop: 15 }]}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Recent Announcements
        </Text>
        <Pressable onPress={() => navigation.navigate('Announcements')}>
          <Text style={{ color: colors.primary, fontWeight: 'bold' }}>View All</Text>
        </Pressable>
      </View>

      {loadingAnnouncements ? (
        <ActivityIndicator size="small" color={colors.primary} />
      ) : (
        recentThreeAnnouncements.map((item) => (
          <Pressable
            key={item.id}
            style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => navigation.navigate('AnnouncementDetails', { announcement: item })}
          >
            <Text style={[styles.cardTitle, { color: colors.text }]}>{item.title}</Text>
            <Text style={[styles.subtext, { color: colors.subtext }]}>
              {item.category} • {item.date}
            </Text>
          </Pressable>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  subtext: {
    fontSize: 13,
  },
  settingsBtn: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
    borderWidth: 1,
  },
  summaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
  },
  countNumber: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFD700',
    marginRight: 16,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  summarySub: {
    fontSize: 13,
    color: '#E8F0FE',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  card: {
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
});
