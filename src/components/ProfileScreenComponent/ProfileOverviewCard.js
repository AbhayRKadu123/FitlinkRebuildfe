
import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';

const ProfileOverviewCard = ({
  totalWeightLifted = '0 kg',
  totalWorkouts = 0,
  totalReps = 0,
  posts = [],
  onViewMore,
  onPostPress,
}) => {
  const { width: screenWidth } = useWindowDimensions();

  // Calculate three equally sized square post images
  const cardWidth = screenWidth - 32;
  const cardPadding = 16;
  const imageGap = 8;

  const postSize =
    (cardWidth - cardPadding * 2 - imageGap * 2) / 3;

  const stats = [
    {
      icon: 'barbell-outline',
      value: totalWeightLifted,
      label: 'Weight Lifted',
      color: '#246BFD',
    },
    {
      icon: 'fitness-outline',
      value: totalWorkouts,
      label: 'Workouts',
      color: '#16A085',
    },
    {
      icon: 'repeat-outline',
      value: totalReps,
      label: 'Total Reps',
      color: '#F39C12',
    },
  ];

  return (
    <View style={styles.card}>

      {/* FITNESS STATS */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>
              Fitness Overview
            </Text>
            <Text style={styles.sectionSubtitle}>
              Your overall training performance
            </Text>
          </View>

          <Ionicons
            name="stats-chart-outline"
            size={22}
            color="#246BFD"
          />
        </View>

        <View style={styles.statsContainer}>
          {stats.map((item, index) => (
            <View style={styles.statItem} key={index}>
              <View
                style={[
                  styles.iconContainer,
                  { backgroundColor: `${item.color}15` },
                ]}
              >
                <Ionicons
                  name={item.icon}
                  size={21}
                  color={item.color}
                />
              </View>

              <Text style={styles.statValue} numberOfLines={1}>
                {item.value}
              </Text>

              <Text style={styles.statLabel}>
                {item.label}
              </Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.divider} />

      {/* POSTS */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Posts</Text>
            <Text style={styles.sectionSubtitle}>
              Your fitness moments
            </Text>
          </View>

          <TouchableOpacity
            onPress={onViewMore}
            activeOpacity={0.7}
          >
            <Text style={styles.viewMoreText}>
              View More
            </Text>
          </TouchableOpacity>
        </View>

        {posts.length > 0 ? (
          <View style={styles.postsContainer}>
            {posts.slice(0, 3).map((post, index) => (
              <TouchableOpacity
                key={post._id || index}
                style={[
                  styles.postItem,
                  {
                    width: postSize,
                    height: postSize,
                  },
                ]}
                activeOpacity={0.85}
                onPress={() => onPostPress?.(post)}
              >
                <Image
                  source={{
                    uri: post.imageUrl || post.image,
                  }}
                  style={styles.postImage}
                  resizeMode="cover"
                />
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <View style={styles.emptyPosts}>
            <Ionicons
              name="images-outline"
              size={30}
              color="#A0A8B5"
            />
            <Text style={styles.emptyPostsText}>
              No posts yet
            </Text>
          </View>
        )}

        {posts.length > 0 && (
          <TouchableOpacity
            style={styles.viewAllButton}
            onPress={onViewMore}
            activeOpacity={0.8}
          >
            <Text style={styles.viewAllText}>
              View All Posts
            </Text>

            <Ionicons
              name="arrow-forward"
              size={16}
              color="#246BFD"
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default ProfileOverviewCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 20,
    paddingVertical: 18,
    paddingHorizontal: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },

  section: {
    width: '100%',
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#172B4D',
  },

  sectionSubtitle: {
    fontSize: 12,
    color: '#8A94A6',
    marginTop: 3,
  },

  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },

  statItem: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#F8FAFD',
    borderRadius: 14,
    paddingVertical: 13,
    paddingHorizontal: 4,
  },

  iconContainer: {
    height: 38,
    width: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 9,
  },

  statValue: {
    fontSize: 16,
    fontWeight: '800',
    color: '#172B4D',
  },

  statLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#8A94A6',
    marginTop: 5,
    textAlign: 'center',
  },

  divider: {
    height: 1,
    backgroundColor: '#EEF1F5',
    marginVertical: 19,
  },

  viewMoreText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#246BFD',
  },

  postsContainer: {
    flexDirection: 'row',
    justifyContent: 'start',
    width: '100%',
  },

  postItem: {
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#F1F4F9',
    marginRight: 8,
  },

  postImage: {
    width: '100%',
    height: '100%',
  },

  emptyPosts: {
    height: 105,
    backgroundColor: '#F8FAFD',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },

  emptyPostsText: {
    fontSize: 12,
    color: '#8A94A6',
    fontWeight: '600',
    marginTop: 7,
  },

  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 14,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#F1F6FF',
    gap: 7,
  },

  viewAllText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#246BFD',
  },
});
