
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@react-native-vector-icons/ionicons';

const ExerciseLibraryCard = ({ onPress }) => {
  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={onPress}
    >
      <View style={styles.iconContainer}>
        <Ionicons
          name="barbell-outline"
          size={28}
          color="#246BFD"
        />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>
          Explore Exercise Library
        </Text>

        <Text style={styles.subtitle}>
          Discover exercises, techniques and muscle groups
        </Text>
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

export default ExerciseLibraryCard;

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
    shadowColor: '#93959a',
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
    fontSize: 16,
    fontWeight: '800',
    color: '#172033',
  },

  subtitle: {
    fontSize: 12,
    color: '#8993A5',
    marginTop: 5,
    lineHeight: 18,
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
