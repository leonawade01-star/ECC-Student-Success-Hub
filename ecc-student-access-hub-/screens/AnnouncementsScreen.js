/**
 * File: screens/AnnouncementsScreen.js
 * Author(s): Richshae Ferguson
 * Contribution: Displays 12 college announcements with search, refresh, loading, error, and empty states.
 */

import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  Pressable,
  ActivityIndicator,
  RefreshControl,
  StyleSheet,
} from 'react-native';
import { ThemeContext } from './ThemeContext';

export default function AnnouncementsScreen({
  navigation,
  announcements,
  loading,
  error,
  onRefresh,
}) {
  const { colors } = useContext(ThemeContext);
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = async () => {
    setRefreshing(true);
    await onRefresh();
    setRefreshing(false);
  };

  const filteredAnnouncements = announcements.filter(
    (item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <View style={[styles.centered, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={[styles.message, { color: colors.text }]}>
          Loading College Announcements...
        </Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.centered, { backgroundColor: colors.background }]}>
        <Text style={[styles.message, { color: colors.danger }]}>{error}</Text>
        <Pressable
          style={[styles.button, { backgroundColor: colors.primary }]}
          onPress={onRefresh}
        >
          <Text style={styles.buttonText}>Try Again</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <TextInput
        style={[
          styles.input,
          { backgroundColor: colors.card, color: colors.text, borderColor: colors.border },
        ]}
        placeholder="Search college announcements..."
        placeholderTextColor={colors.subtext}
        value={search}
        onChangeText={setSearch}
        accessibilityLabel="Search announcements"
      />

      <FlatList
        data={filteredAnnouncements}
        keyExtractor={(item) => item.id}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
        ListEmptyComponent={
          <Text style={[styles.empty, { color: colors.subtext }]}>
            No announcements found.
          </Text>
        }
        renderItem={({ item }) => (
          <Pressable
            style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => navigation.navigate('AnnouncementDetails', { announcement: item })}
            accessibilityLabel={`Open announcement ${item.title}`}
          >
            <Text style={{ color: colors.primary, fontWeight: 'bold', fontSize: 12 }}>
              {item.category} • {item.date}
            </Text>
            <Text style={[styles.cardTitle, { color: colors.text }]}>{item.title}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  message: {
    fontSize: 16,
    marginVertical: 15,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },
  card: {
    padding: 16,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 4,
  },
  empty: {
    textAlign: 'center',
    fontSize: 16,
    marginTop: 40,
  },
  button: {
    padding: 14,
    borderRadius: 8,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});
