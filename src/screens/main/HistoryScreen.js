
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Alert,
} from 'react-native';
// import Ionicons from 'react-native-vector-icons/Ionicons';
import RefreshControl from 'react-native/Libraries/Components/RefreshControl/RefreshControl';
import { SafeAreaView } from 'react-native-safe-area-context';
import API from '../../api/api';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import Ionicons from 'react-native-vector-icons/Ionicons';
import { Ionicons } from '@react-native-vector-icons/ionicons';
const filters = ['All Time', 'This Month', 'Last 3 Months', 'This Year'];

const workouts = [
  {
    id: '1',
    name: 'Push Day',
    exercises: 6,
    duration: 55,
    date: 'Nov 08, 2026',
    icon: 'barbell-outline',
    color: '#EAF1FF',
  },
  {
    id: '2',
    name: 'Pull Day',
    exercises: 5,
    duration: 50,
    date: 'Nov 06, 2026',
    icon: 'fitness-outline',
    color: '#EAF7F1',
  },
  {
    id: '3',
    name: 'Leg Day',
    exercises: 7,
    duration: 65,
    date: 'Nov 04, 2026',
    icon: 'body-outline',
    color: '#FFF3E8',
  },
  {
    id: '4',
    name: 'Shoulder Day',
    exercises: 5,
    duration: 45,
    date: 'Nov 02, 2026',
    icon: 'barbell-outline',
    color: '#F2EDFF',
  },
];

const weeklyData = [1, 2, 2.5, 1.5, 2.4, 1.9, 3];

const StatCard = ({ icon, value, label, color }) => (
  <View style={styles.statCard}>
    <View style={[styles.statIcon, { backgroundColor: color + '18' }]}>
      <Ionicons name={icon} size={21} color={color} />
    </View>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const HistoryScreen = ({ navigation }) => {
  // const [selectedFilter, setSelectedFilter] = useState('All Time');
  const [selectedFilter, setSelectedFilter] = useState('All Time');

  const [workouts, setWorkouts] = useState([]);
  const [statistics, setStatistics] = useState({
    totalWorkouts: 0,
    totalMinutes: 0,
  });
      const [refreshing, setRefreshing] = useState(false);
  
  const [weeklyTrend, setWeeklyTrend] = useState([]);
  const [loading, setLoading] = useState(false);
    const onRefresh = async () => {
        setRefreshing(true);

        try {
            // Call your API to reload screen data here
            setSelectedFilter('All Time'); // Reset filter to default
            setStatistics({
                totalWorkouts: 0,
                totalMinutes: 0,  })
                setWorkouts([]);
                setWeeklyTrend([]);
                setLoading(false);



           
            //   setRememberMe(true);
           fetchWorkoutHistory()
        } catch (error) {
            console.log(error);
        } finally {
            setRefreshing(false);
        }
    };

  const fetchWorkoutHistory = async () => {
    try {
      setLoading(true);

      const response = await API.get('/routines/history?skip=0&limit=5', {
        params: {
          filter: selectedFilter,
        },
      });

      const data = response.data.data;

      setWorkouts(data.history || []);
      setStatistics(data.statistics || {
        totalWorkouts: 0,
        totalMinutes: 0,
      });
      setWeeklyTrend(data.weeklyTrend || []);

    } catch (error) {
      console.log(
        'History API Error:',
        error.response?.data || error.message
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkoutHistory();
  }, [selectedFilter]);
  const handleDeleteExercise = async (exerciseId) => {
    try {
      const response = await API.delete(`/routines/history/${exerciseId}`);

      if (response.data.success) {
        setWorkouts((prev) =>
          prev.filter(
            (ele) => String(ele._id) !== String(exerciseId)
          )
        );

        console.log("Workout deleted successfully");
      }
    } catch (error) {
      console.log(
        "Delete workout error:",
        error.response?.data || error.message
      );
    }
  };


  const handleWorkoutPress = (workout) => {
    // Alert.alert(workout?._id||"id")
    navigation.navigate('HistoryWorkoutScreen', {
      Id: workout?._id
    })
  };

  return (
    // <SafeAreaView style={styles.container} edges={['top']}>
    <>
      <StatusBar
        backgroundColor="#FFFFFF"
        barStyle="dark-content"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
          refreshControl={
                        <RefreshControl
                            refreshing={refreshing}
                            onRefresh={onRefresh}
                            colors={['#2563EB']}
                            progressBackgroundColor="#FFFFFF"
                            size="default"
                        />
                    }
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>History</Text>
            <Text style={styles.subtitle}>
              Track your progress over time
            </Text>
          </View>

          <TouchableOpacity style={styles.calendarButton}>
            <Ionicons name="calendar-outline" size={23} color="#246BFD" />
          </TouchableOpacity>
        </View>

        {/* Date Filters */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
          contentContainerStyle={styles.filterContainer}
        >
          {filters.map((filter) => {
            const active = selectedFilter === filter;

            return (
              <TouchableOpacity
                key={filter}
                style={[
                  styles.filterButton,
                  active && styles.activeFilter,
                ]}
                onPress={() => setSelectedFilter(filter)}
              >
                <Text
                  style={[
                    styles.filterText,
                    active && styles.activeFilterText,
                  ]}
                >
                  {filter}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Statistics */}
        <View style={styles.statsContainer}>
          <StatCard
            icon="barbell-outline"
            value={statistics.totalWorkouts.toString()}
            label="Workouts"
            color="#246BFD"
          />

          <StatCard
            icon="time-outline"
            value={statistics.totalMinutes.toLocaleString()}
            label="Total Minutes"
            color="#4285F4"
          />

          <StatCard
            icon="layers-outline"
            value={workouts.reduce(
              (total, workout) => total + (workout.totalSets || 0),
              0
            ).toString()}
            label="Total Sets"
            color="#FF9635"
          />
        </View>

        {/* Workout Trend */}
        <View style={styles.chartCard}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleContainer}>
              <Ionicons
                name="stats-chart"
                size={21}
                color="#246BFD"
              />
              <Text style={styles.sectionTitle}>Workout Trend</Text>
            </View>

            <Text style={styles.chartPeriod}>Last 7 Weeks</Text>
          </View>

          <View style={styles.chartArea}>
            <View style={styles.yAxis}>
              <Text style={styles.axisText}>3</Text>
              <Text style={styles.axisText}>2</Text>
              <Text style={styles.axisText}>1</Text>
              <Text style={styles.axisText}>0</Text>
            </View>

            <View style={styles.chartContent}>
              <View style={styles.gridLines}>
                {[0, 1, 2, 3].map((item) => (
                  <View key={item} style={styles.gridLine} />
                ))}
              </View>

              <View style={styles.barContainer}>
                {weeklyTrend.map((item, index) => {
                  const maxCount = Math.max(
                    ...weeklyTrend.map((week) => week.count),
                    1
                  );

                  return (
                    <View key={index} style={styles.barColumn}>
                      <View
                        style={[
                          styles.bar,
                          {
                            height: `${(item.count / maxCount) * 100}%`,
                          },
                        ]}
                      />

                      <Text style={styles.weekLabel}>
                        {item.week}
                      </Text>
                    </View>
                  );
                })}
              </View>
            </View>
          </View>
        </View>
        <TouchableOpacity
          style={styles.historyCard}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('DietHistoryScreen')}
        >
          <View style={styles.historyIconContainer}>
            <Ionicons
              name="stats-chart"
              size={25}
              color="#2563EB"
            />
          </View>

          <View style={styles.historyContent}>
            <Text style={styles.historyTitle}>
              Diet History & Analytics
            </Text>

            <Text style={styles.historySubtitle}>
              Track your calories, macros and weekly progress.
            </Text>

            <Text style={styles.historyLink}>
              View History →
            </Text>
          </View>

          <Ionicons
            name="chevron-forward"
            size={22}
            color="#2563EB"
          />
        </TouchableOpacity>

        {/* Recent Workouts */}
        <View style={styles.recentHeader}>
          <Text style={styles.sectionTitle}>Recent Workouts</Text>

          <TouchableOpacity
            onPress={() => navigation.navigate('AllWorkoutHistoryScreen')}
          >
            <Text style={styles.seeAll}>
              See All <Ionicons name="arrow-forward" size={13} />
            </Text>
          </TouchableOpacity>
        </View>

        {loading ? (
          <Text style={styles.emptyText}>Loading workouts...</Text>
        ) : workouts.length === 0 ? (
          <Text style={styles.emptyText}>
            No workouts found for this period.
          </Text>
        ) : (
          workouts.map((workout) => (
            <TouchableOpacity
              key={workout._id}
              style={styles.workoutCard}
              activeOpacity={0.8}
              onPress={() => handleWorkoutPress(workout)}
              // onLongPress={()=>{Alert.alert("do u want to delete this ")}}
              onLongPress={() => {
                Alert.alert(
                  "Delete Exercise",
                  "Are you sure you want to delete this exercise? This action cannot be undone.",
                  [
                    {
                      text: "Cancel",
                      style: "cancel",
                    },
                    {
                      text: "Delete",
                      style: "destructive",
                      onPress: () => {
                        // Add your delete function here
                        handleDeleteExercise(workout._id);
                      },
                    },
                  ],
                  { cancelable: true }
                );
              }}
            >
              <View style={styles.workoutIcon}>
                <Ionicons
                  name="barbell-outline"
                  size={25}
                  color="#246BFD"
                />
              </View>

              <View style={styles.workoutInfo}>
                <Text style={styles.workoutName}>
                  {workout.name}
                </Text>

                <Text style={styles.workoutDetails}>
                  {workout.exercises} exercises • {workout.duration} min
                </Text>

                <Text style={styles.workoutDate}>
                  {new Date(workout.date).toLocaleDateString('en-IN', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                  })}
                </Text>
              </View>

              <View style={styles.completedIcon}>
                <Ionicons
                  name="checkmark"
                  size={15}
                  color="#FFFFFF"
                />
              </View>
            </TouchableOpacity>
          ))
        )}

        {/* Bottom spacing */}
        <View style={{ height: 25 }} />
      </ScrollView>
    </>

  );
};

export default HistoryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9FE',
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 23,
  },

  title: {
    fontSize: 25,
    fontWeight: '800',
    color: '#111C3A',
  },

  subtitle: {
    fontSize: 14,
    color: '#7C87A1',
    marginTop: 5,
  },

  calendarButton: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: '#EAF1FF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  filterScroll: {
    marginBottom: 20,
  },

  filterContainer: {
    alignItems: 'center',
    gap: 8,
  },
  emptyText: {
    textAlign: 'center',
    color: '#8490A9',
    paddingVertical: 30,
    fontSize: 14,
  },

  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 25,
    backgroundColor: '#EDF1F8',
  },

  activeFilter: {
    backgroundColor: '#246BFD',
  },

  filterText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64708B',
  },

  activeFilterText: {
    color: '#FFFFFF',
  },

  statsContainer: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },

  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    paddingVertical: 16,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#AAB5CC',
    shadowOpacity: 0.10,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },

  statIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 9,
  },

  statValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#172343',
  },

  statLabel: {
    fontSize: 11,
    color: '#7C87A1',
    marginTop: 4,
    textAlign: 'center',
  },

  chartCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 17,
    marginBottom: 25,
    elevation: 2,
    shadowColor: '#AAB5CC',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },

  sectionTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#172343',
  },

  chartPeriod: {
    fontSize: 11,
    color: '#7C87A1',
    fontWeight: '600',
  },

  chartArea: {
    height: 155,
    flexDirection: 'row',
  },

  yAxis: {
    justifyContent: 'space-between',
    paddingBottom: 24,
    paddingRight: 10,
  },

  axisText: {
    fontSize: 10,
    color: '#8490A9',
  },

  chartContent: {
    flex: 1,
    position: 'relative',
  },

  gridLines: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'space-between',
    paddingBottom: 25,
  },

  gridLine: {
    height: 1,
    backgroundColor: '#E9EEF7',
    width: '100%',
  },

  barContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
  },

  barColumn: {
    height: '100%',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },

  bar: {
    width: 17,
    backgroundColor: '#3478F6',
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    minHeight: 8,
  },

  weekLabel: {
    fontSize: 10,
    color: '#8490A9',
    marginTop: 8,
  },

  recentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },

  seeAll: {
    color: '#246BFD',
    fontSize: 13,
    fontWeight: '700',
  },

  workoutCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 11,
    elevation: 2,
    shadowColor: '#AAB5CC',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },

  workoutIcon: {
    width: 52,
    height: 52,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },

  workoutInfo: {
    flex: 1,
    marginLeft: 12,
  },

  workoutName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#172343',
  },

  workoutDetails: {
    fontSize: 11,
    color: '#7C87A1',
    marginTop: 5,
  },

  workoutDate: {
    fontSize: 10,
    color: '#A0A9BA',
    marginTop: 4,
  },

  completedIcon: {
    width: 23,
    height: 23,
    borderRadius: 12,
    backgroundColor: '#28B66B',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  // diet history card 
  historyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    // marginHorizontal: 20,
    marginBottom: 25,
    borderWidth: 1,
    // width:"95%",
    borderColor: '#E8EDF5',
  },

  historyIconContainer: {
    width: 52,
    height: 52,
    borderRadius: 15,
    backgroundColor: '#EAF2FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },

  historyContent: {
    flex: 1,
  },

  historyTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#172343',
  },

  historySubtitle: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 5,
    lineHeight: 16,
  },

  historyLink: {
    fontSize: 12,
    color: '#2563EB',
    fontWeight: '700',
    marginTop: 8,
  },
});
