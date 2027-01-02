
import React, { useMemo, useState } from 'react';

import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  StatusBar,
  Modal,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@react-native-vector-icons/ionicons';

const categories = [
  'All',
  'Chest',
  'Back',
  'Shoulders',
  'Biceps',
  'Triceps',
  'Legs',
  'Abs',
];

const exercises = [
  {
    id: '1',
    name: 'Bench Press',
    muscle: 'Chest',
    secondary: 'Triceps, Shoulders',
    equipment: 'Barbell',
    difficulty: 'Intermediate',
    description: 'A compound upper-body exercise that develops chest strength and muscle mass.',
    icon: 'barbell-outline',
  },
  {
    id: '2',
    name: 'Incline Dumbbell Press',
    muscle: 'Chest',
    secondary: 'Shoulders, Triceps',
    equipment: 'Dumbbells',
    difficulty: 'Intermediate',
    description: 'Targets the upper chest using an inclined bench and dumbbells.',
    icon: 'fitness-outline',
  },
  {
    id: '3',
    name: 'Pull Ups',
    muscle: 'Back',
    secondary: 'Biceps, Forearms',
    equipment: 'Pull-up Bar',
    difficulty: 'Advanced',
    description: 'A bodyweight pulling movement that builds back width and upper-body strength.',
    icon: 'barbell-outline',
  },
  {
    id: '4',
    name: 'Lat Pulldown',
    muscle: 'Back',
    secondary: 'Biceps',
    equipment: 'Cable Machine',
    difficulty: 'Beginner',
    description: 'A vertical pulling exercise that focuses on the latissimus dorsi.',
    icon: 'fitness-outline',
  },
  {
    id: '5',
    name: 'Barbell Shoulder Press',
    muscle: 'Shoulders',
    secondary: 'Triceps',
    equipment: 'Barbell',
    difficulty: 'Intermediate',
    description: 'A compound overhead pressing movement for shoulder strength.',
    icon: 'barbell-outline',
  },
  {
    id: '6',
    name: 'Lateral Raises',
    muscle: 'Shoulders',
    secondary: 'Side Delts',
    equipment: 'Dumbbells',
    difficulty: 'Beginner',
    description: 'An isolation exercise that develops the lateral head of the shoulders.',
    icon: 'fitness-outline',
  },
  {
    id: '7',
    name: 'Barbell Curl',
    muscle: 'Biceps',
    secondary: 'Forearms',
    equipment: 'Barbell',
    difficulty: 'Beginner',
    description: 'A classic arm exercise that builds biceps strength and size.',
    icon: 'barbell-outline',
  },
  {
    id: '8',
    name: 'Hammer Curls',
    muscle: 'Biceps',
    secondary: 'Brachialis, Forearms',
    equipment: 'Dumbbells',
    difficulty: 'Beginner',
    description: 'A neutral-grip curl that targets the biceps and brachialis.',
    icon: 'fitness-outline',
  },
  {
    id: '9',
    name: 'Triceps Pushdown',
    muscle: 'Triceps',
    secondary: 'Upper Arms',
    equipment: 'Cable Machine',
    difficulty: 'Beginner',
    description: 'An isolation exercise performed by extending the elbows against cable resistance.',
    icon: 'fitness-outline',
  },
  {
    id: '10',
    name: 'Squats',
    muscle: 'Legs',
    secondary: 'Glutes, Core',
    equipment: 'Barbell',
    difficulty: 'Intermediate',
    description: 'A fundamental lower-body compound exercise for building leg strength.',
    icon: 'barbell-outline',
  },
  {
    id: '11',
    name: 'Leg Press',
    muscle: 'Legs',
    secondary: 'Quadriceps, Glutes',
    equipment: 'Machine',
    difficulty: 'Beginner',
    description: 'A machine-based compound movement for developing lower-body strength.',
    icon: 'fitness-outline',
  },
  {
    id: '12',
    name: 'Plank',
    muscle: 'Abs',
    secondary: 'Core',
    equipment: 'Bodyweight',
    difficulty: 'Beginner',
    description: 'An isometric core exercise that improves stability and abdominal endurance.',
    icon: 'body-outline',
  },
  {
    id: '13',
    name: 'Hanging Leg Raises',
    muscle: 'Abs',
    secondary: 'Hip Flexors',
    equipment: 'Pull-up Bar',
    difficulty: 'Advanced',
    description: 'A bodyweight abdominal exercise that challenges core strength and control.',
    icon: 'body-outline',
  },
];

const ExerciseLibraryScreen = ({ navigation }) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedExercise, setSelectedExercise] = useState(null);

  const filteredExercises = useMemo(() => {
    return exercises.filter(item => {
      const matchesCategory =
        selectedCategory === 'All' ||
        item.muscle === selectedCategory;

      const matchesSearch =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.muscle.toLowerCase().includes(search.toLowerCase()) ||
        item.equipment.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [search, selectedCategory]);

  const getDifficultyColor = difficulty => {
    switch (difficulty) {
      case 'Beginner':
        return {
          backgroundColor: '#E8F8EF',
          color: '#20A464',
        };
      case 'Intermediate':
        return {
          backgroundColor: '#FFF4DF',
          color: '#D99520',
        };
      case 'Advanced':
        return {
          backgroundColor: '#FDECEC',
          color: '#E05252',
        };
      default:
        return {
          backgroundColor: '#F1F3F6',
          color: '#667085',
        };
    }
  };

  const renderExercise = ({ item }) => {
    const difficulty = getDifficultyColor(item.difficulty);

    return (
      <TouchableOpacity
        style={styles.exerciseCard}
        activeOpacity={0.85}
        onPress={() => setSelectedExercise(item)}
      >
        <View style={styles.exerciseTop}>
          <View style={styles.exerciseIcon}>
            <Ionicons
              name={item.icon}
              size={27}
              color="#246BFD"
            />
          </View>

          <View style={styles.exerciseInfo}>
            <Text style={styles.exerciseName}>
              {item.name}
            </Text>

            <Text style={styles.muscleText}>
              {item.muscle} • {item.secondary}
            </Text>
          </View>

          <Ionicons
            name="chevron-forward"
            size={20}
            color="#A0A8B5"
          />
        </View>

        <View style={styles.exerciseDivider} />

        <View style={styles.exerciseBottom}>
          <View style={styles.equipmentInfo}>
            <Ionicons
              name="barbell-outline"
              size={15}
              color="#7C8799"
            />
            <Text style={styles.equipmentText}>
              {item.equipment}
            </Text>
          </View>

          <View
            style={[
              styles.difficultyBadge,
              { backgroundColor: difficulty.backgroundColor },
            ]}
          >
            <Text
              style={[
                styles.difficultyText,
                { color: difficulty.color },
              ]}
            >
              {item.difficulty}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container} edges={['top']}>
      <StatusBar
        backgroundColor="#FFFFFF"
        barStyle="dark-content"
      />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation?.goBack()}
          activeOpacity={0.7}
        >
          <Ionicons
            name="arrow-back"
            size={23}
            color="#172033"
          />
        </TouchableOpacity>

        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>
            Exercise Library
          </Text>
          <Text style={styles.headerSubtitle}>
            Find your next exercise
          </Text>
        </View>

        <View style={styles.headerIcon}>
          <Ionicons
            name="barbell"
            size={23}
            color="#246BFD"
          />
        </View>
      </View>

      {/* Search and Categories */}
      <View style={styles.topContent}>
        <View style={styles.searchContainer}>
          <Ionicons
            name="search-outline"
            size={21}
            color="#8993A5"
          />

          <TextInput
            style={styles.searchInput}
            placeholder="Search exercises, muscles..."
            placeholderTextColor="#A0A8B5"
            value={search}
            onChangeText={setSearch}
          />

          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons
                name="close-circle"
                size={20}
                color="#A0A8B5"
              />
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.categoryHeader}>
          <Text style={styles.categoryTitle}>
            Muscle Groups
          </Text>
          <Text style={styles.totalCount}>
            {filteredExercises.length} exercises
          </Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
        >
          {categories.map(category => {
            const active = selectedCategory === category;

            return (
              <TouchableOpacity
                key={category}
                style={[
                  styles.categoryChip,
                  active && styles.activeCategoryChip,
                ]}
                onPress={() => setSelectedCategory(category)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.categoryChipText,
                    active && styles.activeCategoryText,
                  ]}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Exercise List */}
      <FlatList
        data={filteredExercises}
        keyExtractor={item => item.id}
        renderItem={renderExercise}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons
              name="search-outline"
              size={42}
              color="#A0A8B5"
            />
            <Text style={styles.emptyTitle}>
              No Exercises Found
            </Text>
            <Text style={styles.emptySubtitle}>
              Try another exercise name or muscle group.
            </Text>
          </View>
        }
      />

      {/* Exercise Details Modal */}
      <Modal
        visible={!!selectedExercise}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedExercise(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalHeading}>
                Exercise Details
              </Text>

              <TouchableOpacity
                style={styles.modalClose}
                onPress={() => setSelectedExercise(null)}
              >
                <Ionicons
                  name="close"
                  size={22}
                  color="#475467"
                />
              </TouchableOpacity>
            </View>

            {selectedExercise && (
              <>
                <View style={styles.modalExerciseIcon}>
                  <Ionicons
                    name={selectedExercise.icon}
                    size={36}
                    color="#246BFD"
                  />
                </View>

                <Text style={styles.modalExerciseName}>
                  {selectedExercise.name}
                </Text>

                <Text style={styles.modalMuscle}>
                  {selectedExercise.muscle} • {selectedExercise.secondary}
                </Text>

                <Text style={styles.modalDescription}>
                  {selectedExercise.description}
                </Text>

                <View style={styles.detailRow}>
                  <View style={styles.detailBox}>
                    <Text style={styles.detailLabel}>
                      Equipment
                    </Text>
                    <Text style={styles.detailValue}>
                      {selectedExercise.equipment}
                    </Text>
                  </View>

                  <View style={styles.detailBox}>
                    <Text style={styles.detailLabel}>
                      Difficulty
                    </Text>
                    <Text style={styles.detailValue}>
                      {selectedExercise.difficulty}
                    </Text>
                  </View>
                </View>

                <TouchableOpacity
                  style={styles.doneButton}
                  onPress={() => setSelectedExercise(null)}
                >
                  <Text style={styles.doneButtonText}>
                    Got It
                  </Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default ExerciseLibraryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9FC',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 14,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#EDF0F5',
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: '#F2F5FA',
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerContent: {
    flex: 1,
    marginLeft: 14,
  },

  headerTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#172033',
  },

  headerSubtitle: {
    fontSize: 12,
    color: '#8993A5',
    marginTop: 3,
  },

  headerIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: '#EAF1FF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  topContent: {
    backgroundColor: '#FFFFFF',
    paddingTop: 16,
    paddingBottom: 13,
    borderBottomWidth: 1,
    borderBottomColor: '#EDF0F5',
  },

  searchContainer: {
    height: 50,
    marginHorizontal: 18,
    paddingHorizontal: 14,
    borderRadius: 13,
    backgroundColor: '#F5F7FA',
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EDF0F5',
  },

  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: '#172033',
    paddingVertical: 0,
  },

  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 18,
    marginTop: 20,
    marginBottom: 12,
  },

  categoryTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#172033',
  },

  totalCount: {
    fontSize: 12,
    color: '#8993A5',
  },

  categoryList: {
    paddingHorizontal: 18,
    gap: 9,
  },

  categoryChip: {
    paddingHorizontal: 17,
    paddingVertical: 9,
    borderRadius: 22,
    backgroundColor: '#F3F5F9',
    borderWidth: 1,
    borderColor: '#EDF0F5',
  },

  activeCategoryChip: {
    backgroundColor: '#246BFD',
    borderColor: '#246BFD',
  },

  categoryChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#667085',
  },

  activeCategoryText: {
    color: '#FFFFFF',
  },

  listContent: {
    padding: 18,
    paddingBottom: 30,
  },

  exerciseCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 15,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: '#E9EDF4',
    elevation: 2,
    shadowColor: '#AAB5CC',
    shadowOpacity: 0.07,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },

  exerciseTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  exerciseIcon: {
    width: 53,
    height: 53,
    borderRadius: 15,
    backgroundColor: '#EAF1FF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  exerciseInfo: {
    flex: 1,
    marginLeft: 13,
    marginRight: 8,
  },

  exerciseName: {
    fontSize: 15,
    fontWeight: '800',
    color: '#172033',
  },

  muscleText: {
    fontSize: 11,
    color: '#8993A5',
    marginTop: 5,
  },

  exerciseDivider: {
    height: 1,
    backgroundColor: '#F0F2F6',
    marginVertical: 13,
  },

  exerciseBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  equipmentInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  equipmentText: {
    fontSize: 12,
    color: '#667085',
    fontWeight: '600',
  },

  difficultyBadge: {
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 8,
  },

  difficultyText: {
    fontSize: 10,
    fontWeight: '700',
  },

  emptyContainer: {
    alignItems: 'center',
    paddingTop: 65,
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#172033',
    marginTop: 15,
  },

  emptySubtitle: {
    fontSize: 12,
    color: '#8993A5',
    marginTop: 7,
    textAlign: 'center',
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(12, 22, 40, 0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 22,
  },

  modalContainer: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 22,
    alignItems: 'center',
  },

  modalHeader: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22,
  },

  modalHeading: {
    fontSize: 16,
    fontWeight: '800',
    color: '#172033',
  },

  modalClose: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#F2F5FA',
    alignItems: 'center',
    justifyContent: 'center',
  },

  modalExerciseIcon: {
    width: 75,
    height: 75,
    borderRadius: 22,
    backgroundColor: '#EAF1FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },

  modalExerciseName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#172033',
    textAlign: 'center',
  },

  modalMuscle: {
    fontSize: 12,
    color: '#8993A5',
    marginTop: 6,
    textAlign: 'center',
  },

  modalDescription: {
    fontSize: 13,
    lineHeight: 21,
    color: '#667085',
    textAlign: 'center',
    marginTop: 17,
  },

  detailRow: {
    flexDirection: 'row',
    width: '100%',
    gap: 11,
    marginTop: 22,
  },

  detailBox: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 13,
    borderRadius: 12,
  },

  detailLabel: {
    fontSize: 11,
    color: '#8993A5',
    marginBottom: 6,
  },

  detailValue: {
    fontSize: 13,
    fontWeight: '700',
    color: '#172033',
  },

  doneButton: {
    width: '100%',
    height: 49,
    borderRadius: 13,
    backgroundColor: '#246BFD',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 23,
  },

  doneButtonText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
  },
});
