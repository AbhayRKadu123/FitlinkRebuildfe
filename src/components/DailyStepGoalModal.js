
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Pressable,
  ActivityIndicator,
  Alert,
} from 'react-native';
import Toast from 'react-native-toast-message';

import Ionicons from '@react-native-vector-icons/ionicons';
import API from '../api/api.js';

const DailyStepGoalModal = ({
  visible,
  onClose,
  fetchUserDetails,
  onUpdate,
}) => {
  const [goal, setGoal] = useState('10000');
  const [currentSteps, setCurrentSteps] = useState(0);
  const [distance, setDistance] = useState(0);
  const [calories, setCalories] = useState(0);
  const [loading, setLoading] = useState(false);

  const progress = Math.min(
    (currentSteps / Number(goal || 1)) * 100,
    100,
  );

  // Fetch today's step details
  const fetchTodaySteps = async () => {
    try {
      setLoading(true);

      // Get today's local date in YYYY-MM-DD format
      const today = new Date();

      const year = today.getFullYear();
      const month = String(today.getMonth() + 1).padStart(2, '0');
      const day = String(today.getDate()).padStart(2, '0');

      const todayDate = `${year}-${month}-${day}`;

      const response = await API.get('/steps/today', {
        params: {
          date: todayDate,
        },
      });

      console.log('Today steps API response:', response.data);

      if (response.data.success) {
        const stepData = response.data.data;

        setCurrentSteps(Number(stepData?.steps) || 0);
        setGoal(String(stepData?.goal ?? 10000));
        setDistance(Number(stepData?.distance) || 0);
        setCalories(Number(stepData?.calories) || 0);
      }
    } catch (error) {
      console.log(
        'Fetch today steps error:',
        error.response?.data || error.message,
      );
    } finally {
      setLoading(false);
    }
  };

  // Fetch whenever modal opens
  useEffect(() => {
    if (visible) {
      fetchTodaySteps();
    }
  }, [visible]);

  // Update goal callback
  const handleUpdate = async () => {
  const newGoal = Number(goal);

  if (!Number.isInteger(newGoal) || newGoal < 1000 || newGoal > 100000) {
   Toast.show({
  type: 'error',
  text1: 'Invalid Goal',
  text2: 'Please enter a goal between 1000 and 100000 steps.',
});
    return;
  }

  try {
    setLoading(true);

    const response = await API.put('/steps/updateStepGoal', {
      goal: newGoal,
    });

    if (response.data.success) {
      setGoal(String(newGoal));

      onUpdate?.(newGoal);

  Toast.show({
  type: 'success',
  text1: 'Success',
  text2: 'Your daily step goal has been updated.',
});

      onClose();
    }
  } catch (error) {
    console.log(
      'Update step goal error:',
      error.response?.data || error.message,
    );

  Toast.show({
  type: 'error',
  text1: 'Error',
  text2: error.response?.data?.message || 'Unable to update step goal.',
});
  } finally {
    setLoading(false);
  }
};

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <Pressable
        style={styles.overlay}
        onPress={onClose}
      >
        <Pressable
          style={styles.modal}
          onPress={() => {}}
        >
          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>
                Daily Step Goal
              </Text>

              <Text style={styles.subtitle}>
                Keep moving towards your fitness goal
              </Text>
            </View>

            <TouchableOpacity
              onPress={onClose}
              style={styles.closeButton}
            >
              <Ionicons
                name="close"
                size={22}
                color="#555"
              />
            </TouchableOpacity>
          </View>

          {/* Step Progress */}
          <View style={styles.progressCard}>
            <View style={styles.iconCircle}>
              <Ionicons
                name="footsteps"
                size={30}
                color="#2878E5"
              />
            </View>

            {loading ? (
              <ActivityIndicator
                size="large"
                color="#2878E5"
              />
            ) : (
              <>
                <Text style={styles.steps}>
                  {currentSteps.toLocaleString('en-IN')}
                </Text>

                <Text style={styles.stepLabel}>
                  Steps completed today
                </Text>

                <View style={styles.progressBackground}>
                  <View
                    style={[
                      styles.progressFill,
                      { width: `${progress}%` },
                    ]}
                  />
                </View>

                <Text style={styles.progressText}>
                  {Math.round(progress)}% of your goal
                </Text>

                {/* Distance and Calories */}
                <View style={styles.statsRow}>
                  <View style={styles.statItem}>
                    <Ionicons
                      name="navigate-outline"
                      size={20}
                      color="#2878E5"
                    />

                    <Text style={styles.statsValue}>
                      {distance} km
                    </Text>

                    <Text style={styles.statsLabel}>
                      Distance
                    </Text>
                  </View>

                  <View style={styles.statItem}>
                    <Ionicons
                      name="flame-outline"
                      size={20}
                      color="#2878E5"
                    />

                    <Text style={styles.statsValue}>
                      {calories}
                    </Text>

                    <Text style={styles.statsLabel}>
                      Calories
                    </Text>
                  </View>
                </View>
              </>
            )}
          </View>

          {/* Update Goal */}
          <Text style={styles.inputLabel}>
            Set your daily target
          </Text>

          <View style={styles.inputContainer}>
            <TextInput
              value={goal}
              onChangeText={setGoal}
              keyboardType="numeric"
              placeholder="Enter step goal"
              style={styles.input}
              maxLength={7}
            />

            <Text style={styles.inputSuffix}>
              Steps
            </Text>
          </View>

          <TouchableOpacity
            style={[
              styles.updateButton,
              loading && styles.disabledButton,
            ]}
            onPress={handleUpdate}
            activeOpacity={0.85}
            disabled={loading}
          >
            <Text style={styles.updateButtonText}>
              Update Goal
            </Text>

            <Ionicons
              name="arrow-forward"
              size={19}
              color="#fff"
            />
          </TouchableOpacity>

          <Text style={styles.footer}>
            Stay consistent. Every step counts!
          </Text>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

export default DailyStepGoalModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  modal: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 22,
    elevation: 15,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 22,
  },

  title: {
    fontSize: 21,
    fontWeight: '800',
    color: '#172B4D',
  },

  subtitle: {
    fontSize: 12,
    color: '#8A94A6',
    marginTop: 5,
  },

  closeButton: {
    backgroundColor: '#F2F5F9',
    padding: 7,
    borderRadius: 20,
  },

  progressCard: {
    backgroundColor: '#F2F7FF',
    borderRadius: 18,
    padding: 20,
    alignItems: 'center',
    marginBottom: 23,
  },

  iconCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#E1EDFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },

  steps: {
    fontSize: 32,
    fontWeight: '800',
    color: '#2878E5',
  },

  stepLabel: {
    fontSize: 13,
    color: '#7B8798',
    marginTop: 4,
  },

  progressBackground: {
    width: '100%',
    height: 9,
    backgroundColor: '#DCE7F5',
    borderRadius: 10,
    marginTop: 19,
    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',
    backgroundColor: '#2878E5',
    borderRadius: 10,
  },

  progressText: {
    color: '#2878E5',
    fontWeight: '700',
    fontSize: 12,
    marginTop: 9,
  },

  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 20,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#DCE7F5',
  },

  statItem: {
    alignItems: 'center',
    gap: 4,
  },

  statsValue: {
    fontSize: 17,
    fontWeight: '800',
    color: '#172B4D',
  },

  statsLabel: {
    fontSize: 12,
    color: '#8A94A6',
  },

  inputLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#26354D',
    marginBottom: 10,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#DCE3ED',
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 54,
    marginBottom: 20,
  },

  input: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
    color: '#172B4D',
  },

  inputSuffix: {
    color: '#8A94A6',
    fontSize: 13,
  },

  updateButton: {
    height: 52,
    backgroundColor: '#2878E5',
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },

  disabledButton: {
    opacity: 0.6,
  },

  updateButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
  },

  footer: {
    textAlign: 'center',
    color: '#9AA4B2',
    fontSize: 11,
    marginTop: 16,
  },
});
