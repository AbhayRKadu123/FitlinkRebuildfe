
import React, { useEffect, useState, useCallback } from 'react';
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    ActivityIndicator,
    RefreshControl,
       Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TouchableOpacity } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import API from '../../../api/api';

const COLORS = {
    primary: '#2563EB',
    background: '#F8FAFC',
    white: '#FFFFFF',
    text: '#0F172A',
    secondary: '#64748B',
    border: '#E2E8F0',
    green: '#16A34A',
};

const PAGE_LIMIT = 10;

const AllWorkoutHistoryScreen = () => {
    const [workouts, setWorkouts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const [skip, setSkip] = useState(0);
const navigation = useNavigation();
const handleDeleteExercise = async (exerciseId) => {
    try {
        const response = await API.delete(`/routines/history/${exerciseId}`);

        if (response.data.success) {
            setWorkouts(prev =>
                prev.filter(item => String(item._id) !== String(exerciseId))
            );

            console.log('Workout deleted successfully');
        }
    } catch (error) {
        console.log(
            'Delete workout error:',
            error.response?.data || error.message
        );
    }
};

const handleWorkoutPress = (workout) => {
    navigation.navigate('HistoryWorkoutScreen', {
        Id: workout?._id,
    });
};

const handleWorkoutLongPress = (workout) => {
    Alert.alert(
        'Delete Workout',
        'Are you sure you want to delete this workout? This action cannot be undone.',
        [
            {
                text: 'Cancel',
                style: 'cancel',
            },
            {
                text: 'Delete',
                style: 'destructive',
                onPress: () => handleDeleteExercise(workout._id),
            },
        ],
        { cancelable: true }
    );
};
    const fetchWorkoutHistory = async (currentSkip = 0, isRefresh = false) => {
        try {
            if (currentSkip === 0 && !isRefresh) {
                setLoading(true);
            } else if (isRefresh) {
                setRefreshing(true);
            } else {
                setLoadingMore(true);
            }

            const response = await API.get('/routines/history', {
                params: {
                    skip: currentSkip,
                    limit: PAGE_LIMIT,
                    filter: 'All Time',
                },
            });

            const newWorkouts = response.data.data.history || [];

            setWorkouts(prev =>
                currentSkip === 0
                    ? newWorkouts
                    : [...prev, ...newWorkouts]
            );

            setSkip(currentSkip + newWorkouts.length);

            setHasMore(
                response.data.data.pagination?.hasMore ??
                newWorkouts.length === PAGE_LIMIT
            );

        } catch (error) {
            console.log(
                'Workout History Error:',
                error.response?.data || error.message
            );
        } finally {
            setLoading(false);
            setLoadingMore(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchWorkoutHistory(0);
    }, []);

    const loadMoreWorkouts = () => {
        if (!loading && !loadingMore && !refreshing && hasMore) {
            fetchWorkoutHistory(skip);
        }
    };

    const handleRefresh = () => {
        setHasMore(true);
        setSkip(0);
        fetchWorkoutHistory(0, true);
    };

    const formatDate = date => {
        return new Date(date).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        });
    };
const renderWorkout = ({ item }) => (
    <TouchableOpacity
        style={styles.workoutCard}
        activeOpacity={0.8}
        onPress={() => handleWorkoutPress(item)}
        onLongPress={() => handleWorkoutLongPress(item)}
        delayLongPress={500}
    >
        <View style={styles.iconContainer}>
            <Ionicons
                name="barbell-outline"
                size={25}
                color="#246BFD"
            />
        </View>

        <View style={styles.workoutDetails}>
            <Text style={styles.workoutName}>
                {item.name || 'Workout'}
            </Text>

            <Text style={styles.infoText}>
                {item.exercises} exercises • {item.duration} min
            </Text>

            <Text style={styles.workoutDate}>
                {formatDate(item.date)}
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
);

    const renderFooter = () => {
        if (!loadingMore) return null;

        return (
            <View style={styles.footerLoader}>
                <ActivityIndicator
                    size="small"
                    color={COLORS.primary}
                />
                <Text style={styles.loadingText}>
                    Loading more workouts...
                </Text>
            </View>
        );
    };

    if (loading && workouts.length === 0) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color={COLORS.primary} />
            </View>
        );
    }

 
        return (
    <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
            <TouchableOpacity
                style={styles.backButton}
                onPress={() => navigation.goBack()}
            >
                <Ionicons
                    name="arrow-back"
                    size={22}
                    color={COLORS.text}
                />
            </TouchableOpacity>

            <View style={styles.headerContent}>
                <Text style={styles.headerTitle}>Workout History</Text>
                <Text style={styles.headerSubtitle}>
                    Track your fitness journey
                </Text>
            </View>
        </View>

        <FlatList
            data={workouts}
            keyExtractor={item => item._id}
            renderItem={renderWorkout}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            onEndReached={loadMoreWorkouts}
            onEndReachedThreshold={0.4}
            ListFooterComponent={renderFooter}
            refreshControl={
                <RefreshControl
                    refreshing={refreshing}
                    onRefresh={handleRefresh}
                    tintColor={COLORS.primary}
                />
            }
            ListEmptyComponent={
                <View style={styles.emptyContainer}>
                    <Ionicons
                        name="barbell-outline"
                        size={48}
                        color="#CBD5E1"
                    />
                    <Text style={styles.emptyTitle}>
                        No Workout History
                    </Text>
                    <Text style={styles.emptySubtitle}>
                        Your completed workouts will appear here.
                    </Text>
                </View>
            }
        />
    </View>
);
  
};

export default AllWorkoutHistoryScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 16,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
},

backButton: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
},

headerContent: {
    marginLeft: 14,
},

headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
},

headerSubtitle: {
    fontSize: 12,
    color: COLORS.secondary,
    marginTop: 3,
},
    listContent: {
        padding: 16,
        paddingBottom: 30,
        flexGrow: 1,
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.background,
    },
    workoutCard: {
        backgroundColor: COLORS.white,
        borderRadius: 16,
        padding: 16,
        marginBottom: 14,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    cardTop: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconContainer: {
        width: 44,
        height: 44,
        borderRadius: 12,
        backgroundColor: '#EFF6FF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    workoutDetails: {
        flex: 1,
        marginLeft: 12,
    },
    workoutName: {
        fontSize: 15,
        fontWeight: '700',
        color: COLORS.text,
    },
    workoutDate: {
        fontSize: 12,
        color: COLORS.secondary,
        marginTop: 4,
    },
    completedBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#DCFCE7',
        paddingHorizontal: 8,
        paddingVertical: 5,
        borderRadius: 20,
        gap: 4,
    },
    completedText: {
        fontSize: 10,
        fontWeight: '700',
        color: COLORS.green,
    },
    divider: {
        height: 1,
        backgroundColor: COLORS.border,
        marginVertical: 14,
    },
    cardBottom: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 10,
    },
    infoItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },
    infoText: {
        fontSize: 12,
        color: COLORS.secondary,
        fontWeight: '500',
    },
    footerLoader: {
        paddingVertical: 20,
        alignItems: 'center',
        gap: 8,
    },
    loadingText: {
        fontSize: 12,
        color: COLORS.secondary,
    },
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 80,
    },
    emptyTitle: {
        fontSize: 17,
        fontWeight: '700',
        color: COLORS.text,
        marginTop: 15,
    },
    emptySubtitle: {
        fontSize: 13,
        color: COLORS.secondary,
        marginTop: 6,
        textAlign: 'center',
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

iconContainer: {
    width: 52,
    height: 52,
    borderRadius: 13,
    backgroundColor: '#EAF1FF',
    alignItems: 'center',
    justifyContent: 'center',
},

workoutDetails: {
    flex: 1,
    marginLeft: 12,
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
});
