/**
 * File: screens/AddEditTaskScreen.js
 * Author(s): Leona Wade and Jade-Ashley Brown
 * Contribution: Form for adding or editing tasks with required field & date validation.
 */

import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { ThemeContext } from './ThemeContext';

export default function AddEditTaskScreen({ route, navigation, tasks, updateTasks }) {
  const { colors } = useContext(ThemeContext);
  const existingTask = route.params?.task || null;

  const [title, setTitle] = useState(existingTask ? existingTask.title : '');
  const [course, setCourse] = useState(existingTask ? existingTask.course : '');
  const [dueDate, setDueDate] = useState(existingTask ? existingTask.dueDate : '');
  const [priority, setPriority] = useState(existingTask ? existingTask.priority : 'Medium');

  const isValidDate = (dateString) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) return false;
    const date = new Date(dateString);
    return !isNaN(date.getTime()) && date.toISOString().startsWith(dateString);
  };

  const handleSave = async () => {
    Keyboard.dismiss();

    if (title.trim() === '' || course.trim() === '' || dueDate.trim() === '') {
      Alert.alert('Validation Error', 'Please fill in all required fields.');
      return;
    }

    if (!isValidDate(dueDate.trim())) {
      Alert.alert('Invalid Date', 'Please enter a valid due date as YYYY-MM-DD (e.g., 2026-12-15).');
      return;
    }

    try {
      let updatedTasks;
      if (existingTask) {
        updatedTasks = tasks.map((item) =>
          item.id === existingTask.id
            ? {
                ...item,
                title: title.trim(),
                course: course.trim(),
                dueDate: dueDate.trim(),
                priority: priority,
              }
            : item
        );
      } else {
        const newTask = {
          id: Date.now().toString(),
          title: title.trim(),
          course: course.trim(),
          dueDate: dueDate.trim(),
          priority: priority,
          completed: false,
        };
        updatedTasks = [newTask, ...tasks];
      }

      await updateTasks(updatedTasks);
      Alert.alert(
        'Success',
        existingTask ? 'Task updated successfully!' : 'Task saved successfully!',
        [{ text: 'OK', onPress: () => navigation.goBack() }]
      );
    } catch (error) {
      Alert.alert('Error', 'Could not save task.');
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={[styles.label, { color: colors.text }]}>Task Title *</Text>
        <TextInput
          style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
          placeholder="e.g., Complete React Native Project"
          placeholderTextColor={colors.subtext}
          value={title}
          onChangeText={setTitle}
        />

        <Text style={[styles.label, { color: colors.text }]}>Course / Module *</Text>
        <TextInput
          style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
          placeholder="e.g., CSYS2101"
          placeholderTextColor={colors.subtext}
          value={course}
          onChangeText={setCourse}
        />

        <Text style={[styles.label, { color: colors.text }]}>Due Date (YYYY-MM-DD) *</Text>
        <TextInput
          style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
          placeholder="e.g., 2026-12-10"
          placeholderTextColor={colors.subtext}
          value={dueDate}
          onChangeText={setDueDate}
        />

        <Text style={[styles.label, { color: colors.text }]}>Priority</Text>
        <View style={styles.priorityRow}>
          {['Low', 'Medium', 'High'].map((level) => {
            const active = priority === level;
            return (
              <Pressable
                key={level}
                style={[
                  styles.priorityBtn,
                  {
                    backgroundColor: active ? colors.primary : colors.card,
                    borderColor: colors.border,
                  },
                ]}
                onPress={() => setPriority(level)}
              >
                <Text style={{ color: active ? 'white' : colors.text, fontWeight: 'bold' }}>
                  {level}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Pressable
          style={[styles.saveButton, { backgroundColor: colors.primary }]}
          onPress={handleSave}
        >
          <Text style={styles.buttonText}>
            {existingTask ? 'Update Task' : 'Save Task'}
          </Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  label: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 6,
    marginTop: 12,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  priorityRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  priorityBtn: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
  },
  saveButton: {
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 25,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
