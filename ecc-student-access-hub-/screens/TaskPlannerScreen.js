/**
 * File: screens/TaskPlannerScreen.js
 * Author(s): Earl Miller and Brandon Beswick
 * Contribution: Displays academic tasks with All/Active/Completed filters, completion toggle, and delete.
 */

import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  Alert,
  StyleSheet,
} from 'react-native';
import { ThemeContext } from './ThemeContext';

export default function TaskPlannerScreen({ navigation, tasks, updateTasks }) {
  const { colors } = useContext(ThemeContext);
  const [filter, setFilter] = useState('All');

  const completeTask = async (id) => {
    const updated = tasks.map((item) =>
      item.id === id ? { ...item, completed: !item.completed } : item
    );
    await updateTasks(updated);
    Alert.alert('Updated', 'Task completion status updated.');
  };

  const deleteTask = (id) => {
    Alert.alert('Delete Task', 'Are you sure you want to delete this task?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          const updated = tasks.filter((item) => item.id !== id);
          await updateTasks(updated);
          Alert.alert('Deleted', 'Task removed.');
        },
      },
    ]);
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'Active') return !task.completed;
    if (filter === 'Completed') return task.completed;
    return true;
  });

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Pressable
        style={({ pressed }) => [
          styles.addButton,
          { backgroundColor: pressed ? '#003366' : colors.primary },
        ]}
        onPress={() => navigation.navigate('AddEditTask', { task: null })}
        accessibilityLabel="Add New Task"
      >
        <Text style={styles.buttonText}>+ Add New Task</Text>
      </Pressable>

      
      <View style={styles.filterRow}>
        {['All', 'Active', 'Completed'].map((tab) => {
          const isSelected = filter === tab;
          return (
            <Pressable
              key={tab}
              style={[
                styles.filterBtn,
                {
                  backgroundColor: isSelected ? colors.primary : colors.card,
                  borderColor: colors.border,
                },
              ]}
              onPress={() => setFilter(tab)}
            >
              <Text style={{ color: isSelected ? 'white' : colors.text, fontWeight: 'bold' }}>
                {tab}
              </Text>
            </Pressable>
          );
        })}
      </View>

      
      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={[styles.empty, { color: colors.subtext }]}>
            No {filter.toLowerCase()} tasks found.
          </Text>
        }
        renderItem={({ item }) => (
          <View
            style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
          >
            <Pressable
              style={styles.taskRow}
              onPress={() => completeTask(item.id)}
              accessibilityLabel={`Mark ${item.title} as ${
                item.completed ? 'active' : 'completed'
              }`}
            >
              <Text style={{ fontSize: 20, color: colors.primary, marginRight: 10 }}>
                {item.completed ? '✓' : '○'}
              </Text>
              <Text
                style={[
                  styles.taskTitle,
                  {
                    color: colors.text,
                    textDecorationLine: item.completed ? 'line-through' : 'none',
                  },
                ]}
              >
                {item.title}
              </Text>
            </Pressable>

            <Text style={[styles.meta, { color: colors.subtext }]}>
              Course: {item.course}
            </Text>
            <Text style={[styles.meta, { color: colors.subtext }]}>
              Due: {item.dueDate} • Priority: {item.priority}
            </Text>

            <View style={styles.actionRow}>
              <Pressable
                style={styles.actionBtn}
                onPress={() => navigation.navigate('AddEditTask', { task: item })}
              >
                <Text style={{ color: colors.primary, fontWeight: 'bold' }}>Edit</Text>
              </Pressable>

              <Pressable style={styles.actionBtn} onPress={() => deleteTask(item.id)}>
                <Text style={{ color: colors.danger, fontWeight: 'bold' }}>Delete</Text>
              </Pressable>
            </View>
          </View>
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
  addButton: {
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 15,
  },
  filterBtn: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
  },
  card: {
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 12,
  },
  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  taskTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    flex: 1,
  },
  meta: {
    fontSize: 14,
    marginLeft: 30,
    marginBottom: 2,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 15,
    marginTop: 10,
  },
  actionBtn: {
    padding: 6,
  },
  empty: {
    textAlign: 'center',
    fontSize: 16,
    marginTop: 30,
  },
});
