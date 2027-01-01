
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@react-native-vector-icons/ionicons';

const exerciseData = [
  {
    id: '1',
    name: 'Bench Press',
    muscleGroup: 'Chest',
    lastWeight: 80,
    lastReps: 8,
    bestWeight: 100,
    previousWeight: 75,
    sessions: 18,
    progress: 'Improving',
  },
  {
    id: '2',
    name: 'Pull Ups',
    muscleGroup: 'Back',
    lastWeight: 10,
    lastReps: 10,
    bestWeight: 20,
    previousWeight: 5,
    sessions: 15,
    progress: 'Improving',
  },
  {
    id: '3',
    name: 'Barbell Squat',
    muscleGroup: 'Legs',
    lastWeight: 100,
    lastReps: 6,
    bestWeight: 120,
    previousWeight: 100,
    sessions: 12,
    progress: 'Maintaining',
  },
  {
    id: '4',
    name: 'Shoulder Press',
    muscleGroup: 'Shoulders',
    lastWeight: 40,
    lastReps: 10,
    bestWeight: 50,
    previousWeight: 35,
    sessions: 10,
    progress: 'Improving',
  },
  {
    id: '5',
    name: 'Barbell Curl',
    muscleGroup: 'Biceps',
    lastWeight: 30,
    lastReps: 8,
    bestWeight: 35,
    previousWeight: 30,
    sessions: 9,
    progress: 'Maintaining',
  },
  {
    id: '6',
    name: 'Triceps Pushdown',
    muscleGroup: 'Triceps',
    lastWeight: 25,
    lastReps: 12,
    bestWeight: 30,
    previousWeight: 30,
    sessions: 8,
    progress: 'Declining',
  },
];

const ExerciseProgressScreen = ({ navigation }) => {
  const [search, setSearch] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');

  const filters = ['All', 'Chest', 'Back', 'Shoulders', 'Biceps', 'Triceps', 'Legs'];

  const filteredExercises = exerciseData.filter(exercise => {
    const matchesSearch = exercise.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      selectedFilter === 'All' ||
      exercise.muscleGroup === selectedFilter;

    return matchesSearch && matchesFilter;
  });

  const improvingCount = exerciseData.filter(
    item => item.progress === 'Improving'
  ).length;

  const renderProgressStatus = progress => {
    if (progress === 'Improving') {
      return {
        color: '#16A36A',
        backgroundColor: '#E8F8F0',
        icon: 'trending-up',
      };
    }

    if (progress === 'Declining') {
      return {
        color: '#E05252',
        backgroundColor: '#FDECEC',
        icon: 'trending-down',
      };
    }

    return {
      color: '#D18A24',
      backgroundColor: '#FFF5E5',
      icon: 'remove-outline',
    };
  };

  const renderExercise = exercise => {
    const status = renderProgressStatus(exercise.progress);

    return (
      <View style={styles.exerciseCard} key={exercise.id}>
        <View style={styles.exerciseTop}>
          <View style={styles.exerciseIcon}>
            <Ionicons
              name="barbell-outline"
              size={24}
              color="#246BFD"
            />
          </View>

          <View style={styles.exerciseInfo}>
            <Text style={styles.exerciseName}>{exercise.name}</Text>
            <Text style={styles.muscleText}>
              {exercise.muscleGroup} • {exercise.sessions} sessions
            </Text>
          </View>

          <View
            style={[
              styles.statusBadge,
              { backgroundColor: status.backgroundColor },
            ]}
          >
            <Ionicons
              name={status.icon}
              size={13}
              color={status.color}
            />
            <Text style={[styles.statusText, { color: status.color }]}>
              {exercise.progress}
            </Text>
          </View>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Latest Weight</Text>
            <Text style={styles.statValue}>
              {exercise.lastWeight} kg
            </Text>
            <Text style={styles.statSub}>
              {exercise.lastReps} reps
            </Text>
          </View>

          <View style={styles.statDivider} />

          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Personal Best</Text>
            <Text style={styles.statValue}>
              {exercise.bestWeight} kg
            </Text>
            <Text style={styles.statSub}>Best recorded weight</Text>
          </View>

          <View style={styles.statDivider} />

          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Previous</Text>
            <Text style={styles.statValue}>
              {exercise.previousWeight} kg
            </Text>
            <Text style={styles.statSub}>Previous session</Text>
          </View>
        </View>

        <View style={styles.cardFooter}>
          <Text style={styles.footerText}>
            Track your performance over time
          </Text>

          <TouchableOpacity
            style={styles.analysisButton}
            activeOpacity={0.8}
            onPress={() =>
              navigation.navigate('ExerciseAnalysisScreen', {
                exerciseId: exercise.id,
                exerciseName: exercise.name,
              })
            }
          >
            <Text style={styles.analysisButtonText}>Get Analysis</Text>
            <Ionicons name="arrow-forward" size={15} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container} edges={['top']}>
      <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={23} color="#172033" />
        </TouchableOpacity>

        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Exercise Progress</Text>
          <Text style={styles.headerSubtitle}>
            Track your strength and performance
          </Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Overview */}
        <View style={styles.overviewCard}>
          <View style={styles.overviewHeader}>
            <View>
              <Text style={styles.overviewTitle}>Your Performance</Text>
              <Text style={styles.overviewSubtitle}>
                Overall exercise progress
              </Text>
            </View>

            <View style={styles.overviewIcon}>
              <Ionicons name="analytics" size={25} color="#FFFFFF" />
            </View>
          </View>

          <View style={styles.overviewStats}>
            <View style={styles.overviewStat}>
              <Text style={styles.overviewNumber}>
                {exerciseData.length}
              </Text>
              <Text style={styles.overviewLabel}>Exercises</Text>
            </View>

            <View style={styles.overviewDivider} />

            <View style={styles.overviewStat}>
              <Text style={styles.overviewNumber}>
                {improvingCount}
              </Text>
              <Text style={styles.overviewLabel}>Improving</Text>
            </View>

            <View style={styles.overviewDivider} />

            <View style={styles.overviewStat}>
              <Text style={styles.overviewNumber}>
                {exerciseData.reduce(
                  (total, item) => total + item.sessions,
                  0
                )}
              </Text>
              <Text style={styles.overviewLabel}>Total Sessions</Text>
            </View>
          </View>
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={20} color="#8A94A6" />

          <TextInput
            style={styles.searchInput}
            placeholder="Search exercises..."
            placeholderTextColor="#9AA3B2"
            value={search}
            onChangeText={setSearch}
          />

          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons name="close-circle" size={19} color="#8A94A6" />
            </TouchableOpacity>
          )}
        </View>

        {/* Filters */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterContainer}
        >
          {filters.map(filter => (
            <TouchableOpacity
              key={filter}
              style={[
                styles.filterButton,
                selectedFilter === filter && styles.activeFilter,
              ]}
              onPress={() => setSelectedFilter(filter)}
            >
              <Text
                style={[
                  styles.filterText,
                  selectedFilter === filter && styles.activeFilterText,
                ]}
              >
                {filter}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Exercise List */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Your Exercises</Text>
            <Text style={styles.sectionSubtitle}>
              {filteredExercises.length} exercises found
            </Text>
          </View>
        </View>

        {filteredExercises.length > 0 ? (
          filteredExercises.map(renderExercise)
        ) : (
          <View style={styles.emptyContainer}>
            <Ionicons
              name="barbell-outline"
              size={42}
              color="#B8C2D2"
            />
            <Text style={styles.emptyTitle}>No exercises found</Text>
            <Text style={styles.emptySubtitle}>
              Try another search or muscle group.
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default ExerciseProgressScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F8FC',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: '#F1F5FB',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },

  headerContent: {
    flex: 1,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#172033',
  },

  headerSubtitle: {
    fontSize: 12,
    color: '#8A94A6',
    marginTop: 3,
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 35,
  },

  overviewCard: {
    backgroundColor: '#246BFD',
    borderRadius: 20,
    padding: 18,
    marginBottom: 20,
  },

  overviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  overviewTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#FFFFFF',
  },

  overviewSubtitle: {
    fontSize: 12,
    color: '#DCE7FF',
    marginTop: 4,
  },

  overviewIcon: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  overviewStats: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 24,
  },

  overviewStat: {
    flex: 1,
    alignItems: 'center',
  },

  overviewNumber: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
  },

  overviewLabel: {
    fontSize: 11,
    color: '#DCE7FF',
    marginTop: 4,
  },

  overviewDivider: {
    width: 1,
    height: 35,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },

  searchContainer: {
    height: 52,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#E9EDF4',
    marginBottom: 15,
  },

  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: '#172033',
  },

  filterContainer: {
    paddingBottom: 20,
    gap: 9,
  },

  filterButton: {
    paddingHorizontal: 17,
    paddingVertical: 9,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E6EAF1',
  },

  activeFilter: {
    backgroundColor: '#246BFD',
    borderColor: '#246BFD',
  },

  filterText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#657086',
  },

  activeFilterText: {
    color: '#FFFFFF',
  },

  sectionHeader: {
    marginBottom: 13,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#172033',
  },

  sectionSubtitle: {
    fontSize: 12,
    color: '#929BAB',
    marginTop: 4,
  },

  exerciseCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 15,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: '#E9EDF4',
    elevation: 2,
    shadowColor: '#000000',
    shadowOpacity: 0.04,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },

  exerciseTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  exerciseIcon: {
    width: 45,
    height: 45,
    borderRadius: 13,
    backgroundColor: '#EEF4FF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  exerciseInfo: {
    flex: 1,
    marginLeft: 11,
  },

  exerciseName: {
    fontSize: 15,
    fontWeight: '800',
    color: '#172033',
  },

  muscleText: {
    fontSize: 11,
    color: '#929BAB',
    marginTop: 4,
  },

  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },

  statusText: {
    fontSize: 10,
    fontWeight: '700',
  },

  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 19,
    paddingVertical: 14,
    backgroundColor: '#F7F9FC',
    borderRadius: 12,
  },

  statItem: {
    flex: 1,
    alignItems: 'center',
  },

  statLabel: {
    fontSize: 10,
    color: '#929BAB',
    marginBottom: 6,
  },

  statValue: {
    fontSize: 15,
    fontWeight: '800',
    color: '#172033',
  },

  statSub: {
    fontSize: 9,
    color: '#929BAB',
    marginTop: 4,
  },

  statDivider: {
    width: 1,
    height: 38,
    backgroundColor: '#E3E8F0',
  },

  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 15,
  },

  footerText: {
    flex: 1,
    fontSize: 10,
    color: '#929BAB',
    marginRight: 8,
  },

  analysisButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#246BFD',
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderRadius: 10,
    gap: 7,
  },

  analysisButtonText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },

  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 45,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
  },

  emptyTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#172033',
    marginTop: 12,
  },

  emptySubtitle: {
    fontSize: 12,
    color: '#929BAB',
    marginTop: 5,
  },
});
