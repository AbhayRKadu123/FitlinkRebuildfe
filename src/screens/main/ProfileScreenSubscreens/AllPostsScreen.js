
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';

const dummyPosts = [
  { _id: '1', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500' },
  { _id: '2', image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=500' },
  { _id: '3', image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500' },
  { _id: '4', image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=500' },
  { _id: '5', image: 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=500' },
  { _id: '6', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500' },
  { _id: '7', image: 'https://images.unsplash.com/photo-1599058917212-d750089bc07d?w=500' },
  { _id: '8', image: 'https://images.unsplash.com/photo-1549476464-37392f717541?w=500' },
  { _id: '9', image: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=500' },
];

const dummyWorkouts = [
  {
    _id: 'w1',
    routineName: 'Push Day',
    date: '02 Jan 2027',
    duration: '55 min',
    totalExercises: 5,
    totalSets: 18,
    totalWeight: '4,250 kg',
  },
  {
    _id: 'w2',
    routineName: 'Pull Day',
    date: '01 Jan 2027',
    duration: '48 min',
    totalExercises: 6,
    totalSets: 20,
    totalWeight: '3,800 kg',
  },
  {
    _id: 'w3',
    routineName: 'Leg Day',
    date: '30 Dec 2026',
    duration: '65 min',
    totalExercises: 5,
    totalSets: 22,
    totalWeight: '6,200 kg',
  },
];
const WorkoutCard = ({ item, onPress }) => (
  <TouchableOpacity
    style={styles.workoutCard}
    activeOpacity={0.8}
    onPress={onPress}
  >
    <View style={styles.workoutTop}>
      <View style={styles.workoutIcon}>
        <Ionicons name="barbell-outline" size={23} color="#246BFD" />
      </View>

      <View style={styles.workoutInfo}>
        <Text style={styles.workoutName}>{item.routineName}</Text>
        <Text style={styles.workoutDate}>{item.date}</Text>
      </View>

      <Ionicons name="chevron-forward" size={20} color="#A0A8B5" />
    </View>

    <View style={styles.workoutDivider} />

    <View style={styles.workoutStats}>
      <View style={styles.workoutStat}>
        <Ionicons name="time-outline" size={16} color="#246BFD" />
        <Text style={styles.workoutStatValue}>{item.duration}</Text>
        <Text style={styles.workoutStatLabel}>Duration</Text>
      </View>

      <View style={styles.workoutStat}>
        <Ionicons name="fitness-outline" size={16} color="#20A66B" />
        <Text style={styles.workoutStatValue}>{item.totalExercises}</Text>
        <Text style={styles.workoutStatLabel}>Exercises</Text>
      </View>

      <View style={styles.workoutStat}>
        <Ionicons name="layers-outline" size={16} color="#F39C12" />
        <Text style={styles.workoutStatValue}>{item.totalSets}</Text>
        <Text style={styles.workoutStatLabel}>Sets</Text>
      </View>

      <View style={styles.workoutStat}>
        <Ionicons name="barbell-outline" size={16} color="#8B5CF6" />
        <Text style={styles.workoutStatValue}>{item.totalWeight}</Text>
        <Text style={styles.workoutStatLabel}>Weight</Text>
      </View>
    </View>
  </TouchableOpacity>
);

const AllPostsScreen = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState('Posts');

  const currentData = activeTab === 'Posts' ? dummyPosts : dummyWorkouts;

  const renderPost = ({ item }) => (
    <TouchableOpacity
      style={styles.gridItem}
      activeOpacity={0.85}
      onPress={() => navigation.navigate('PostDetails', { post: item })}
    >
      <Image
        source={{ uri: item.image }}
        style={styles.postImage}
        resizeMode="cover"
      />

      <View style={styles.imageOverlay}>
        <Ionicons name="heart" size={13} color="#FFFFFF" />
        <Text style={styles.imageOverlayText}>View</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={23} color="#172B4D" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>My Activity</Text>

        <View style={{ width: 35 }} />
      </View>

      {/* TABS */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'Posts' && styles.activeTab]}
          onPress={() => setActiveTab('Posts')}
        >
          <Ionicons
            name="grid-outline"
            size={19}
            color={activeTab === 'Posts' ? '#246BFD' : '#8A94A6'}
          />
          <Text
            style={[
              styles.tabText,
              activeTab === 'Posts' && styles.activeTabText,
            ]}
          >
            Posts
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'Workouts' && styles.activeTab]}
          onPress={() => setActiveTab('Workouts')}
        >
          <Ionicons
            name="barbell-outline"
            size={19}
            color={activeTab === 'Workouts' ? '#246BFD' : '#8A94A6'}
          />
          <Text
            style={[
              styles.tabText,
              activeTab === 'Workouts' && styles.activeTabText,
            ]}
          >
            Workouts
          </Text>
        </TouchableOpacity>
      </View>

      {/* GRID */}
    {activeTab === 'Posts' ? (
<FlatList
  key="posts-grid"
  data={dummyPosts}
  renderItem={renderPost}
  keyExtractor={item => item._id}
  numColumns={3}
  showsVerticalScrollIndicator={false}
  contentContainerStyle={styles.gridContainer}
  columnWrapperStyle={styles.gridRow}
/>
) : (
  <FlatList
    data={dummyWorkouts}
    keyExtractor={item => item._id}
    showsVerticalScrollIndicator={false}
    contentContainerStyle={styles.workoutsContainer}
    renderItem={({ item }) => (
      <WorkoutCard
        item={item}
        onPress={() =>
          navigation.navigate('HistoryWorkout', { Id: item._id })
        }
      />
    )}
    ListEmptyComponent={
      <View style={styles.emptyContainer}>
        <Ionicons name="barbell-outline" size={45} color="#A0A8B5" />
        <Text style={styles.emptyTitle}>No workouts yet</Text>
        <Text style={styles.emptySubtitle}>
          Your completed workouts will appear here.
        </Text>
      </View>
    }
  />
)}
    </View>
  );
};

export default AllPostsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  header: {
    height: 55,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF1F5',
  },

  backButton: {
    width: 35,
    height: 35,
    justifyContent: 'center',
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#172B4D',
  },

  tabContainer: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E8EDF5',
  },

  tab: {
    flex: 1,
    height: 53,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },

  activeTab: {
    borderBottomColor: '#246BFD',
  },

  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8A94A6',
  },

  activeTabText: {
    color: '#246BFD',
    fontWeight: '800',
  },

  gridContainer: {
    paddingTop: 3,
    paddingBottom: 25,
  },

  gridRow: {
    gap: 3,
    marginBottom: 3,
  },

  gridItem: {
    flex: 1,
    aspectRatio: 1,
    backgroundColor: '#F1F4F9',
    position: 'relative',
    overflow: 'hidden',
  },

  postImage: {
    width: '100%',
    height: '100%',
  },

  imageOverlay: {
    position: 'absolute',
    bottom: 7,
    right: 7,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(0,0,0,0.45)',
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 10,
  },

  imageOverlayText: {
    fontSize: 10,
    color: '#FFFFFF',
    fontWeight: '700',
  },

  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 100,
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#172B4D',
    marginTop: 12,
  },

  emptySubtitle: {
    fontSize: 12,
    color: '#8A94A6',
    marginTop: 5,
  },
  workoutsContainer: {
  padding: 16,
  paddingBottom: 30,
},

workoutCard: {
  backgroundColor: '#FFFFFF',
  borderRadius: 16,
  padding: 15,
  marginBottom: 13,
  borderWidth: 1,
  borderColor: '#EDF1F7',
  elevation: 2,
  shadowColor: '#000',
  shadowOpacity: 0.04,
  shadowRadius: 5,
  shadowOffset: { width: 0, height: 2 },
},

workoutTop: {
  flexDirection: 'row',
  alignItems: 'center',
},

workoutIcon: {
  width: 44,
  height: 44,
  borderRadius: 13,
  backgroundColor: '#EEF4FF',
  alignItems: 'center',
  justifyContent: 'center',
},

workoutInfo: {
  flex: 1,
  marginLeft: 12,
},

workoutName: {
  fontSize: 15,
  fontWeight: '800',
  color: '#172B4D',
},

workoutDate: {
  fontSize: 12,
  color: '#8A94A6',
  marginTop: 4,
},

workoutDivider: {
  height: 1,
  backgroundColor: '#EEF1F5',
  marginVertical: 14,
},

workoutStats: {
  flexDirection: 'row',
  justifyContent: 'space-between',
},

workoutStat: {
  alignItems: 'center',
  flex: 1,
},

workoutStatValue: {
  fontSize: 12,
  fontWeight: '800',
  color: '#172B4D',
  marginTop: 5,
},

workoutStatLabel: {
  fontSize: 10,
  color: '#8A94A6',
  marginTop: 3,
},
});
