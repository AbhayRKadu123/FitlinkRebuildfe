
import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  Switch,
  TextInput,
  ActivityIndicator,
  Alert,
  ScrollView,
} from 'react-native';

import { Ionicons } from '@react-native-vector-icons/ionicons';
import API from '../api/api';

const DAYS = [
  { label: 'Sun', value: 0 },
  { label: 'Mon', value: 1 },
  { label: 'Tue', value: 2 },
  { label: 'Wed', value: 3 },
  { label: 'Thu', value: 4 },
  { label: 'Fri', value: 5 },
  { label: 'Sat', value: 6 },
];

const getDeviceTimezone = () => {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata';
  } catch {
    return 'Asia/Kolkata';
  }
};

const SetWorkoutReminder = ({ visible, onClose, onSaved }) => {
  const [enabled, setEnabled] = useState(false);
  const [selectedDays, setSelectedDays] = useState([]);
  const [reminderTime, setReminderTime] = useState('18:00');
  const [timezone, setTimezone] = useState(getDeviceTimezone());
  const [skipIfWorkoutCompleted, setSkipIfWorkoutCompleted] =
    useState(true);

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  // Fetch existing reminder settings
  const fetchReminderSettings = async () => {
    try {
      setLoading(true);

      const response = await API.get('/userinfo/workout-reminder');

      if (response.data.success && response.data.workoutReminder) {
        const reminder = response.data.workoutReminder;

        setEnabled(reminder.enabled ?? false);
        setSelectedDays(reminder.days ?? []);
        setReminderTime(reminder.reminderTime || '18:00');
        setTimezone(reminder.timezone || getDeviceTimezone());
        setSkipIfWorkoutCompleted(
          reminder.skipIfWorkoutCompleted ?? true
        );
      }
    } catch (error) {
      console.log(
        'Fetch workout reminder error:',
        error.response?.data || error.message
      );

      Alert.alert('Error', 'Unable to load workout reminder settings.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (visible) {
      fetchReminderSettings();
    }
  }, [visible]);

  // Select / deselect workout days
  const toggleDay = (day) => {
    setSelectedDays(previous =>
      previous.includes(day)
        ? previous.filter(item => item !== day)
        : [...previous, day].sort((a, b) => a - b)
    );
  };

  // Save reminder settings
  const handleSave = async () => {
    if (enabled && selectedDays.length === 0) {
      Alert.alert(
        'Select Workout Days',
        'Please select at least one workout day.'
      );
      return;
    }

    if (!/^([01]\d|2[0-3]):([0-5]\d)$/.test(reminderTime)) {
      Alert.alert(
        'Invalid Time',
        'Please enter time in HH:mm format, for example 18:00.'
      );
      return;
    }

    try {
      setSaving(true);

      const payload = {
        enabled,
        days: selectedDays,
        reminderTime,
        timezone,
        skipIfWorkoutCompleted,
      };

      const response = await API.put(
        '/userinfo/workout-reminder',
        payload
      );

      if (response.data.success) {
        Alert.alert(
          'Success',
          'Workout reminder settings saved successfully.'
        );

        onSaved?.(response.data.workoutReminder);
        onClose();
      }
    } catch (error) {
      console.log(
        'Save workout reminder error:',
        error.response?.data || error.message
      );

      Alert.alert(
        'Error',
        error.response?.data?.message ||
          'Unable to save workout reminder settings.'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>

          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>Workout Reminder</Text>
              <Text style={styles.subtitle}>
                Stay consistent with your training.
              </Text>
            </View>

            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close-circle-outline" size={28} color="#64748B" />
            </TouchableOpacity>
          </View>

          {loading ? (
            <View style={styles.loader}>
              <ActivityIndicator size="large" color="#246BFD" />
              <Text style={styles.loadingText}>
                Loading settings...
              </Text>
            </View>
          ) : (
            <ScrollView
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >

              {/* Enable Reminder */}
              <View style={styles.settingCard}>
                <View style={styles.settingIcon}>
                  <Ionicons
                    name="notifications-outline"
                    size={23}
                    color="#246BFD"
                  />
                </View>

                <View style={styles.settingInfo}>
                  <Text style={styles.settingTitle}>
                    Workout Notifications
                  </Text>
                  <Text style={styles.settingSubtitle}>
                    Receive reminders on workout days
                  </Text>
                </View>

                <Switch
                  value={enabled}
                  onValueChange={setEnabled}
                  trackColor={{
                    false: '#D1D5DB',
                    true: '#A9C5FF',
                  }}
                  thumbColor={enabled ? '#246BFD' : '#F4F4F5'}
                />
              </View>

              {/* Workout Days */}
              <Text style={styles.sectionTitle}>
                Workout Days
              </Text>

              <Text style={styles.sectionSubtitle}>
                Select the days you want to train.
              </Text>

              <View style={styles.daysContainer}>
                {DAYS.map(day => {
                  const isSelected = selectedDays.includes(day.value);

                  return (
                    <TouchableOpacity
                      key={day.value}
                      style={[
                        styles.dayButton,
                        isSelected && styles.selectedDayButton,
                      ]}
                      onPress={() => toggleDay(day.value)}
                      activeOpacity={0.8}
                    >
                      <Text
                        style={[
                          styles.dayText,
                          isSelected && styles.selectedDayText,
                        ]}
                      >
                        {day.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {/* Reminder Time */}
              <Text style={styles.sectionTitle}>
                Reminder Time
              </Text>

              <View style={styles.timeContainer}>
                <View style={styles.timeIcon}>
                  <Ionicons
                    name="time-outline"
                    size={23}
                    color="#246BFD"
                  />
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={styles.timeLabel}>
                    Notification time
                  </Text>
                  <Text style={styles.timeHint}>
                    Enter time in 24-hour format
                  </Text>
                </View>

                <TextInput
                  style={styles.timeInput}
                  value={reminderTime}
                  onChangeText={setReminderTime}
                  placeholder="18:00"
                  placeholderTextColor="#999"
                  keyboardType="numbers-and-punctuation"
                  maxLength={5}
                  textAlign="center"
                />
              </View>

              {/* Skip completed workout */}
              <View style={styles.skipCard}>
                <View style={styles.settingIcon}>
                  <Ionicons
                    name="checkmark-circle-outline"
                    size={23}
                    color="#16A34A"
                  />
                </View>

                <View style={styles.settingInfo}>
                  <Text style={styles.settingTitle}>
                    Skip Completed Workouts
                  </Text>
                  <Text style={styles.settingSubtitle}>
                    Don't remind me if I already worked out today.
                  </Text>
                </View>

                <Switch
                  value={skipIfWorkoutCompleted}
                  onValueChange={setSkipIfWorkoutCompleted}
                  trackColor={{
                    false: '#D1D5DB',
                    true: '#A9C5FF',
                  }}
                  thumbColor={
                    skipIfWorkoutCompleted ? '#246BFD' : '#F4F4F5'
                  }
                />
              </View>

              {/* Timezone */}
              <View style={styles.timezoneContainer}>
                <Ionicons
                  name="globe-outline"
                  size={17}
                  color="#64748B"
                />
                <Text style={styles.timezoneText}>
                  Timezone: {timezone}
                </Text>
              </View>

              {/* Save Button */}
              <TouchableOpacity
                style={[
                  styles.saveButton,
                  saving && { opacity: 0.7 },
                ]}
                onPress={handleSave}
                disabled={saving}
              >
                {saving ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.saveButtonText}>
                    Save Reminder Settings
                  </Text>
                )}
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.cancelButton}
                onPress={onClose}
                disabled={saving}
              >
                <Text style={styles.cancelButtonText}>
                  Cancel
                </Text>
              </TouchableOpacity>

            </ScrollView>
          )}
        </View>
      </View>
    </Modal>
  );
};

export default SetWorkoutReminder;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15,23,42,0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 18,
  },

  modalContainer: {
    width: '100%',
    maxHeight: '90%',
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 22,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 23,
  },

  title: {
    fontSize: 21,
    fontWeight: '800',
    color: '#172B4D',
  },

  subtitle: {
    fontSize: 13,
    color: '#8491A5',
    marginTop: 5,
  },

  loader: {
    height: 300,
    justifyContent: 'center',
    alignItems: 'center',
  },

  loadingText: {
    color: '#64748B',
    marginTop: 12,
    fontSize: 13,
  },

  settingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F8FF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 24,
  },

  settingIcon: {
    width: 43,
    height: 43,
    borderRadius: 12,
    backgroundColor: '#E8F0FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  settingInfo: {
    flex: 1,
  },

  settingTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#172B4D',
  },

  settingSubtitle: {
    fontSize: 11,
    color: '#8491A5',
    marginTop: 4,
    lineHeight: 16,
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#172B4D',
    marginBottom: 5,
  },

  sectionSubtitle: {
    fontSize: 12,
    color: '#8491A5',
    marginBottom: 15,
  },

  daysContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 27,
  },

  dayButton: {
    width: 39,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
  },

  selectedDayButton: {
    backgroundColor: '#246BFD',
  },

  dayText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#64748B',
  },

  selectedDayText: {
    color: '#FFFFFF',
  },

  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F8FF',
    borderRadius: 14,
    padding: 13,
    marginTop: 10,
    marginBottom: 24,
  },

  timeIcon: {
    width: 43,
    height: 43,
    borderRadius: 12,
    backgroundColor: '#E8F0FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  timeLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#172B4D',
  },

  timeHint: {
    fontSize: 10,
    color: '#8491A5',
    marginTop: 4,
  },

  timeInput: {
    width: 76,
    height: 43,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DCE6F7',
    borderRadius: 10,
    color: '#172B4D',
    fontSize: 15,
    fontWeight: '700',
  },

  skipCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 14,
    padding: 13,
  },

  timezoneContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 17,
    marginBottom: 20,
  },

  timezoneText: {
    fontSize: 11,
    color: '#64748B',
    marginLeft: 7,
  },

  saveButton: {
    height: 51,
    backgroundColor: '#246BFD',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },

  cancelButton: {
    alignItems: 'center',
    paddingVertical: 14,
  },

  cancelButtonText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '600',
  },
});
