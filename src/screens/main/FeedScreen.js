
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  StatusBar,
} from 'react-native';

import { Ionicons } from '@react-native-vector-icons/ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';

const dummyPosts = [
  {
    _id: '1',
    type: 'image',
    user: 'Rahul Sharma',
    username: '@rahul_fitness',
    avatar: 'https://i.pravatar.cc/150?img=12',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900',
    caption: 'Consistency is the key! Another productive chest day completed. 💪',
    likes: 124,
    comments: 18,
    time: '2 hours ago',
  },
  {
    _id: '2',
    type: 'workout',
    user: 'Amit Patil',
    username: '@amit_lifts',
    avatar: 'https://i.pravatar.cc/150?img=11',
    caption: 'Leg day completed! Pushing for progressive overload every week.',
    likes: 86,
    comments: 12,
    time: '5 hours ago',
    workout: {
      routine: 'Leg Day',
      duration: '65 min',
      exercises: 6,
      sets: 22,
      weight: '6,200 kg',
    },
  },
  {
    _id: '3',
    type: 'image',
    user: 'Sneha Joshi',
    username: '@sneha_fitness',
    avatar: 'https://i.pravatar.cc/150?img=47',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900',
    caption: 'Small improvements every day. Keep moving forward! 🔥',
    likes: 205,
    comments: 31,
    time: '1 day ago',
  },
  {
    _id: '4',
    type: 'workout',
    user: 'Vikas More',
    username: '@vikas_strength',
    avatar: 'https://i.pravatar.cc/150?img=13',
    caption: 'Push workout done. Feeling stronger every week!',
    likes: 67,
    comments: 9,
    time: '1 day ago',
    workout: {
      routine: 'Push Day',
      duration: '52 min',
      exercises: 5,
      sets: 18,
      weight: '4,500 kg',
    },
  },
];

const FeedScreen = ({ navigation }) => {
  const [likedPosts, setLikedPosts] = useState([]);

  const handleLike = (postId) => {
    setLikedPosts(prev =>
      prev.includes(postId)
        ? prev.filter(id => id !== postId)
        : [...prev, postId]
    );
  };

  const renderWorkout = (workout) => (
    <View style={styles.workoutContainer}>
      <View style={styles.workoutHeader}>
        <View style={styles.workoutIcon}>
          <Ionicons name="barbell" size={25} color="#246BFD" />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.workoutTitle}>{workout.routine}</Text>
          <Text style={styles.workoutSubtitle}>Completed workout</Text>
        </View>

        <View style={styles.completedBadge}>
          <Ionicons name="checkmark-circle" size={14} color="#20A66B" />
          <Text style={styles.completedText}>Completed</Text>
        </View>
      </View>

      <View style={styles.workoutDivider} />

      <View style={styles.workoutStats}>
        <View style={styles.workoutStat}>
          <Ionicons name="time-outline" size={19} color="#246BFD" />
          <Text style={styles.workoutValue}>{workout.duration}</Text>
          <Text style={styles.workoutLabel}>Duration</Text>
        </View>

        <View style={styles.workoutStat}>
          <Ionicons name="fitness-outline" size={19} color="#20A66B" />
          <Text style={styles.workoutValue}>{workout.exercises}</Text>
          <Text style={styles.workoutLabel}>Exercises</Text>
        </View>

        <View style={styles.workoutStat}>
          <Ionicons name="layers-outline" size={19} color="#F39C12" />
          <Text style={styles.workoutValue}>{workout.sets}</Text>
          <Text style={styles.workoutLabel}>Sets</Text>
        </View>

        <View style={styles.workoutStat}>
          <Ionicons name="barbell-outline" size={19} color="#8B5CF6" />
          <Text style={styles.workoutValue}>{workout.weight}</Text>
          <Text style={styles.workoutLabel}>Weight</Text>
        </View>
      </View>
    </View>
  );

  const renderPost = (post) => {
    const isLiked = likedPosts.includes(post._id);

    return (
      <View style={styles.postCard} key={post._id}>

        {/* USER INFORMATION */}
        <View style={styles.postHeader}>
          <Image
            source={{ uri: post.avatar }}
            style={styles.avatar}
          />

          <View style={styles.userInfo}>
            <Text style={styles.userName}>{post.user}</Text>
            <Text style={styles.username}>
              {post.username} · {post.time}
            </Text>
          </View>

          <TouchableOpacity>
            <Ionicons
              name="ellipsis-horizontal"
              size={22}
              color="#52627A"
            />
          </TouchableOpacity>
        </View>

        {/* CAPTION */}
        <Text style={styles.caption}>{post.caption}</Text>

        {/* IMAGE OR WORKOUT */}
        {post.type === 'image' ? (
          <Image
            source={{ uri: post.image }}
            style={styles.postImage}
            resizeMode="cover"
          />
        ) : (
          renderWorkout(post.workout)
        )}

        {/* LIKE AND COMMENT */}
        <View style={styles.actionContainer}>
          <View style={styles.leftActions}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => handleLike(post._id)}
            >
              <Ionicons
                name={isLiked ? 'heart' : 'heart-outline'}
                size={25}
                color={isLiked ? '#EF4444' : '#172B4D'}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButton}
              onPress={() =>
                navigation.navigate('PostComments', { postId: post._id })
              }
            >
              <Ionicons
                name="chatbubble-outline"
                size={23}
                color="#172B4D"
              />
            </TouchableOpacity>
          </View>

          <TouchableOpacity>
            <Ionicons
              name="bookmark-outline"
              size={23}
              color="#172B4D"
            />
          </TouchableOpacity>
        </View>

        <Text style={styles.likesText}>
          {post.likes + (isLiked ? 1 : 0)} likes
        </Text>

        <TouchableOpacity
          onPress={() =>
            navigation.navigate('PostComments', { postId: post._id })
          }
        >
          <Text style={styles.commentsText}>
            View all {post.comments} comments
          </Text>
        </TouchableOpacity>

      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>FitLink</Text>
          <Text style={styles.headerSubtitle}>Fitness Community</Text>
        </View>

        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('CreatePost')}
        >
          <Ionicons name="add" size={23} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* FEED */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.feedContent}
      >
        <View style={styles.feedHeading}>
          <View>
            <Text style={styles.feedTitle}>Your Feed</Text>
            <Text style={styles.feedSubtitle}>
              See what your fitness community is doing
            </Text>
          </View>
        </View>

        {dummyPosts.map(renderPost)}

        <View style={styles.endMessage}>
          <Ionicons name="people-outline" size={25} color="#8A94A6" />
          <Text style={styles.endText}>
            You're all caught up!
          </Text>
          <Text style={styles.endSubtitle}>
            More fitness updates will appear here.
          </Text>
        </View>

      </ScrollView>

      {/* FLOATING CREATE POST BUTTON */}
      <TouchableOpacity
        style={styles.floatingButton}
        activeOpacity={0.85}
        onPress={() => navigation.navigate('CreatePost')}
      >
        <Ionicons name="add" size={24} color="#FFFFFF" />
        <Text style={styles.floatingButtonText}>Create Post</Text>
      </TouchableOpacity>

    </SafeAreaView>
  );
};

export default FeedScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },

  header: {
    height: 62,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 17,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#EEF1F5',
  },

  logo: {
    fontSize: 22,
    fontWeight: '900',
    color: '#246BFD',
  },

  headerSubtitle: {
    fontSize: 10,
    color: '#8A94A6',
    marginTop: 1,
  },

  addButton: {
    width: 39,
    height: 39,
    borderRadius: 13,
    backgroundColor: '#246BFD',
    alignItems: 'center',
    justifyContent: 'center',
  },

  feedContent: {
    paddingBottom: 100,
  },

  feedHeading: {
    paddingHorizontal: 16,
    paddingVertical: 17,
  },

  feedTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#172B4D',
  },

  feedSubtitle: {
    fontSize: 12,
    color: '#8A94A6',
    marginTop: 4,
  },

  postCard: {
    backgroundColor: '#FFFFFF',
    marginBottom: 12,
    paddingVertical: 14,
  },

  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginBottom: 12,
  },

  avatar: {
    width: 43,
    height: 43,
    borderRadius: 22,
    backgroundColor: '#EEF1F5',
  },

  userInfo: {
    flex: 1,
    marginLeft: 11,
  },

  userName: {
    fontSize: 14,
    fontWeight: '800',
    color: '#172B4D',
  },

  username: {
    fontSize: 11,
    color: '#8A94A6',
    marginTop: 3,
  },

  caption: {
    fontSize: 13,
    color: '#34445C',
    lineHeight: 20,
    paddingHorizontal: 15,
    marginBottom: 12,
  },

  postImage: {
    width: '100%',
    height: 340,
    backgroundColor: '#EEF1F5',
  },

  workoutContainer: {
    marginHorizontal: 15,
    padding: 15,
    borderRadius: 15,
    backgroundColor: '#F7F9FF',
    borderWidth: 1,
    borderColor: '#E4EBF8',
  },

  workoutHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  workoutIcon: {
    width: 46,
    height: 46,
    borderRadius: 13,
    backgroundColor: '#E8F0FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },

  workoutTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#172B4D',
  },

  workoutSubtitle: {
    fontSize: 11,
    color: '#8A94A6',
    marginTop: 4,
  },

  completedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#E9F8F0',
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 8,
  },

  completedText: {
    color: '#20A66B',
    fontSize: 10,
    fontWeight: '700',
  },

  workoutDivider: {
    height: 1,
    backgroundColor: '#E5EAF2',
    marginVertical: 15,
  },

  workoutStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  workoutStat: {
    flex: 1,
    alignItems: 'center',
  },

  workoutValue: {
    fontSize: 11,
    fontWeight: '800',
    color: '#172B4D',
    marginTop: 6,
  },

  workoutLabel: {
    fontSize: 9,
    color: '#8A94A6',
    marginTop: 3,
  },

  actionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    marginTop: 12,
  },

  leftActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 17,
  },

  actionButton: {
    padding: 2,
  },

  likesText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#172B4D',
    paddingHorizontal: 16,
    marginTop: 7,
  },

  commentsText: {
    fontSize: 12,
    color: '#8A94A6',
    paddingHorizontal: 16,
    marginTop: 5,
  },

  endMessage: {
    alignItems: 'center',
    paddingVertical: 30,
  },

  endText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#52627A',
    marginTop: 8,
  },

  endSubtitle: {
    fontSize: 11,
    color: '#A0A8B5',
    marginTop: 4,
  },

  floatingButton: {
    position: 'absolute',
    bottom: 18,
    right: 18,
    backgroundColor: '#246BFD',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 13,
    borderRadius: 30,
    gap: 7,
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },

  floatingButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
});
