/**
 * File: App.js
 * Author(s): [Team Member Name]
 * Contribution: Root navigator connecting all screens and managing AsyncStorage task state.
 */

import React, { useState, useEffect, useContext } from 'react';
import { View, Text, Pressable, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { ThemeProvider, ThemeContext } from './screens/ThemeContext';
import WelcomeScreen from './screens/WelcomeScreen';
import DashboardScreen from './screens/DashboardScreen';
import AnnouncementsScreen from './screens/AnnouncementsScreen';
import AnnouncementDetailsScreen from './screens/AnnouncementDetailsScreen';
import TaskPlannerScreen from './screens/TaskPlannerScreen';
import AddEditTaskScreen from './screens/AddEditTaskScreen';
import SettingsScreen from './screens/SettingsScreen';

const TASKS_STORAGE_KEY = 'eccStudentTasks';

const DEFAULT_TASKS = [
  {
    id: '1',
    title: 'Submit React Native Group Project',
    course: 'CSYS2101 - Mobile App Dev',
    dueDate: '2026-12-05',
    priority: 'High',
    completed: false,
  },
  {
    id: '2',
    title: 'Database Normalization Quiz',
    course: 'CSYS2104 - Database Systems',
    dueDate: '2026-12-08',
    priority: 'Medium',
    completed: false,
  },
  {
    id: '3',
    title: 'MIS Systems Analysis Case Study',
    course: 'MGMT2010 - MIS Principles',
    dueDate: '2026-12-12',
    priority: 'Low',
    completed: false,
  },
];

const ECC_TITLES = [
  'Semester I Final Examination Timetable Released',
  'ECC Career & Tech Expo at Mountain View Campus',
  'Library Extended Study Hours for Finals Week',
  'Bursary & Financial Aid Applications Now Open',
  'Student Council Sports Day Registration',
  'MIS Department Guest Lecture: Cloud Computing',
  'Campus Wi-Fi Maintenance Notice - Saturday',
  'Academic Advisement Week for Year 2 Students',
  'Health & Wellness Fair at Main Auditorium',
  'Graduation Clearance Deadline Reminder',
  'New Computer Lab Opening in Block C',
  'Course Evaluation Survey Now Live on Portal',
];

function AppNavigator() {
  const { colors } = useContext(ThemeContext);
  const [tasks, setTasks] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [loadingAnnouncements, setLoadingAnnouncements] = useState(true);
  const [announcementError, setAnnouncementError] = useState(null);
  const [stack, setStack] = useState([{ name: 'Welcome', params: {} }]);

  const currentScreen = stack[stack.length - 1];

  const navigation = {
    navigate: (name, params = {}) => setStack((prev) => [...prev, { name, params }]),
    replace: (name, params = {}) => setStack([{ name, params }]),
    goBack: () => setStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev)),
  };

  // Load saved tasks from AsyncStorage when the app opens
  useEffect(() => {
    const loadTasks = async () => {
      try {
        const saved = await AsyncStorage.getItem(TASKS_STORAGE_KEY);
        if (saved !== null) {
          setTasks(JSON.parse(saved));
        } else {
          setTasks(DEFAULT_TASKS);
          await AsyncStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(DEFAULT_TASKS));
        }
      } catch (error) {
        Alert.alert('Error', 'Unable to load saved tasks.');
      }
    };
    loadTasks();
  }, []);

  // Save updated task list to state and AsyncStorage
  const updateTasks = async (newTasks) => {
    try {
      setTasks(newTasks);
      await AsyncStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(newTasks));
    } catch (error) {
      Alert.alert('Error', 'Unable to save tasks.');
    }
  };

  // Retrieve 12 announcements from API with reliable local fallback
  const fetchAnnouncements = async () => {
    setLoadingAnnouncements(true);
    setAnnouncementError(null);
    try {
      const response = await fetch('https://typicode.com');
      if (!response.ok) throw new Error('Network error');
      const data = await response.json();

      const formatted = data.map((item, index) => ({
        id: String(item.id),
        title: ECC_TITLES[index] || item.title,
        category: index % 2 === 0 ? 'Academic Affairs' : 'Student Services',
        date: `Nov ${28 - index}, 2026`,
        body: `Dear Students,\n\nPlease take note of the official notice regarding "${
          ECC_TITLES[index] || item.title
        }". Contact your department office if additional assistance is required.\n\nDetails: ${item.body}`,
      }));

      setAnnouncements(formatted);
    } catch (error) {
      const fallback = ECC_TITLES.map((title, index) => ({
        id: String(index + 1),
        title,
        category: index % 2 === 0 ? 'Academic Affairs' : 'Student Services',
        date: `Nov ${28 - index}, 2026`,
        body: `Dear Students,\n\nPlease be advised regarding "${title}". All students at Excelsior Community College are encouraged to check their student email or visit the administrative office for further details.`,
      }));
      setAnnouncements(fallback);
    } finally {
      setLoadingAnnouncements(false);
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const titles = {
    Dashboard: 'ECC Student Hub',
    Announcements: 'College Announcements',
    AnnouncementDetails: 'Announcement Details',
    TaskPlanner: 'Task Planner',
    AddEditTask: 'Manage Task',
    Settings: 'Settings',
  };

  if (currentScreen.name === 'Welcome') {
    return <WelcomeScreen navigation={navigation} />;
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View
        style={{
          backgroundColor: colors.primary,
          paddingTop: 44,
          paddingBottom: 14,
          paddingHorizontal: 16,
          flexDirection: 'row',
          alignItems: 'center',
        }}
      >
        {stack.length > 1 && (
          <Pressable
            onPress={navigation.goBack}
            style={{ marginRight: 14, padding: 6 }}
            accessibilityLabel="Go back"
          >
            <Text style={{ color: 'white', fontSize: 18, fontWeight: 'bold' }}>← Back</Text>
          </Pressable>
        )}
        <Text style={{ color: 'white', fontSize: 19, fontWeight: 'bold' }}>
          {titles[currentScreen.name]}
        </Text>
      </View>

      {currentScreen.name === 'Dashboard' && (
        <DashboardScreen
          navigation={navigation}
          tasks={tasks}
          announcements={announcements}
          loadingAnnouncements={loadingAnnouncements}
        />
      )}
      {currentScreen.name === 'Announcements' && (
        <AnnouncementsScreen
          navigation={navigation}
          announcements={announcements}
          loading={loadingAnnouncements}
          error={announcementError}
          onRefresh={fetchAnnouncements}
        />
      )}
      {currentScreen.name === 'AnnouncementDetails' && (
        <AnnouncementDetailsScreen route={{ params: currentScreen.params }} />
      )}
      {currentScreen.name === 'TaskPlanner' && (
        <TaskPlannerScreen
          navigation={navigation}
          tasks={tasks}
          updateTasks={updateTasks}
        />
      )}
      {currentScreen.name === 'AddEditTask' && (
        <AddEditTaskScreen
          route={{ params: currentScreen.params }}
          navigation={navigation}
          tasks={tasks}
          updateTasks={updateTasks}
        />
      )}
      {currentScreen.name === 'Settings' && <SettingsScreen />}
    </View>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppNavigator />
    </ThemeProvider>
  );
}
