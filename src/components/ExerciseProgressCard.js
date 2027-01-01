
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@react-native-vector-icons/ionicons';

const ExerciseProgressCard = ({ onPress }) => {
  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={onPress}
    >
      <View style={styles.iconContainer}>
        <Ionicons
          name="trending-up"
          size={28}
          color="#246BFD"
        />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>
          Exercise Progress & Analytics
        </Text>

        <Text style={styles.subtitle}>
          Track your strength, weight and reps across all workouts
        </Text>

        <View style={styles.actionRow}>
          <Text style={styles.actionText}>
            View Your Progress
          </Text>
          <Ionicons
            name="arrow-forward"
            size={15}
            color="#246BFD"
          />
        </View>
      </View>

      <View style={styles.arrowContainer}>
        <Ionicons
          name="chevron-forward"
          size={20}
          color="#246BFD"
        />
      </View>
    </TouchableOpacity>
  );
};

export default ExerciseProgressCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 16,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: '#E8EDF5',
    elevation: 2,
    shadowColor: '#AAB5CC',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },

  iconContainer: {
    width: 54,
    height: 54,
    borderRadius: 15,
    backgroundColor: '#EAF1FF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  content: {
    flex: 1,
    marginLeft: 14,
  },

  title: {
    fontSize: 15,
    fontWeight: '800',
    color: '#172033',
  },

  subtitle: {
    fontSize: 11,
    color: '#8993A5',
    marginTop: 5,
    lineHeight: 17,
  },

  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 9,
    gap: 5,
  },

  actionText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#246BFD',
  },

  arrowContainer: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: '#F1F5FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
});
