
import React, { useState, useEffect, useCallback } from 'react';

import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
    RefreshControl,
} from 'react-native';

import { Ionicons } from '@react-native-vector-icons/ionicons';
import API from '../../../api/api';

const DAILY_GOAL = 10000;

const formatDate = (dateString) => {
    const [year, month, day] = dateString.split('-');

    const date = new Date(
        Number(year),
        Number(month) - 1,
        Number(day)
    );

    return date.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });
};

const getDayName = (dateString) => {
    const [year, month, day] = dateString.split('-');

    const date = new Date(
        Number(year),
        Number(month) - 1,
        Number(day)
    );

    return date.toLocaleDateString('en-IN', {
        weekday: 'long',
    });
};

const StepHistoryScreen = ({ navigation }) => {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState('');

    const fetchHistory = useCallback(async (isRefresh = false) => {
        try {
            setError('');

            if (isRefresh) {
                setRefreshing(true);
            } else {
                setLoading(true);
            }

            const response = await API.get('/steps/history');

            setHistory(response.data.data || []);

        } catch (err) {
            console.log(
                'Step history error:',
                err.response?.data || err.message
            );

            setError(
                err.response?.data?.message ||
                'Unable to load step history'
            );

        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        fetchHistory();
    }, [fetchHistory]);

    // Last 7 recorded days
    const weeklyHistory = history.slice(0, 7);

    const weeklySteps = weeklyHistory.reduce(
        (total, item) => total + (item.steps || 0),
        0
    );

    const dailyAverage = weeklyHistory.length
        ? Math.round(weeklySteps / weeklyHistory.length)
        : 0;

    const totalSteps = history.reduce(
        (total, item) => total + (item.steps || 0),
        0
    );

    const renderHistoryItem = ({ item }) => {
        const progress = Math.min(
            ((item.steps || 0) / (item.goal || DAILY_GOAL)) * 100,
            100
        );

        const completed = (item.steps || 0) >=
            (item.goal || DAILY_GOAL);

        return (
            <View style={styles.historyCard}>

                <View style={styles.historyTop}>
                    <View style={styles.dateSection}>
                        <View style={styles.dateIcon}>
                            <Ionicons
                                name="calendar-outline"
                                size={19}
                                color="#2563EB"
                            />
                        </View>

                        <View>
                            <Text style={styles.dateText}>
                                {formatDate(item.date)}
                            </Text>

                            <Text style={styles.dayText}>
                                {getDayName(item.date)}
                            </Text>
                        </View>
                    </View>

                    {completed ? (
                        <View style={styles.completedBadge}>
                            <Ionicons
                                name="checkmark-circle"
                                size={13}
                                color="#16A34A"
                            />
                            <Text style={styles.completedText}>
                                Goal reached
                            </Text>
                        </View>
                    ) : (
                        <Text style={styles.percentageText}>
                            {Math.round(progress)}%
                        </Text>
                    )}
                </View>

                <View style={styles.stepsRow}>
                    <Text style={styles.stepsCount}>
                        {(item.steps || 0).toLocaleString('en-IN')}
                    </Text>

                    <Text style={styles.goalText}>
                        / {(item.goal || DAILY_GOAL).toLocaleString('en-IN')} steps
                    </Text>
                </View>

                <View style={styles.progressTrack}>
                    <View
                        style={[
                            styles.progressFill,
                            { width: `${progress}%` },
                        ]}
                    />
                </View>

                <View style={styles.statsRow}>
                    <View style={styles.smallStat}>
                        <Ionicons
                            name="navigate-outline"
                            size={15}
                            color="#2563EB"
                        />
                        <Text style={styles.smallStatText}>
                            {(item.distance || 0).toFixed(2)} km
                        </Text>
                    </View>

                    <View style={styles.smallStat}>
                        <Ionicons
                            name="flame-outline"
                            size={15}
                            color="#F97316"
                        />
                        <Text style={styles.smallStatText}>
                            {item.calories || 0} kcal
                        </Text>
                    </View>
                </View>

            </View>
        );
    };

    if (loading) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator
                    size="large"
                    color="#2563EB"
                />
                <Text style={styles.loadingText}>
                    Loading step history...
                </Text>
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
                        color="#172343"
                    />
                </TouchableOpacity>

                <View style={styles.headerTextContainer}>
                    <Text style={styles.headerTitle}>
                        Step History
                    </Text>

                    <Text style={styles.headerSubtitle}>
                        Track your daily activity
                    </Text>
                </View>
            </View>

            <FlatList
                data={history}
                keyExtractor={(item) => item._id}
                renderItem={renderHistoryItem}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.listContent}

                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={() => fetchHistory(true)}
                        colors={['#2563EB']}
                    />
                }

                ListHeaderComponent={
                    <>
                        {/* Weekly Summary */}
                        <Text style={styles.sectionTitle}>
                            Your Overview
                        </Text>

                        <View style={styles.summaryCard}>
                            <View style={styles.summaryMain}>
                                <View style={styles.summaryIcon}>
                                    <Ionicons
                                        name="footsteps"
                                        size={24}
                                        color="#FFFFFF"
                                    />
                                </View>

                                <View>
                                    <Text style={styles.summaryLabel}>
                                        Last 7 recorded days
                                    </Text>

                                    <Text style={styles.summaryValue}>
                                        {weeklySteps.toLocaleString('en-IN')}
                                    </Text>

                                    <Text style={styles.summaryUnit}>
                                        Total steps
                                    </Text>
                                </View>
                            </View>

                            <View style={styles.summaryDivider} />

                            <View style={styles.summaryBottom}>
                                <View>
                                    <Text style={styles.summarySmallLabel}>
                                        Daily average
                                    </Text>

                                    <Text style={styles.summarySmallValue}>
                                        {dailyAverage.toLocaleString('en-IN')}
                                    </Text>
                                </View>

                                <View>
                                    <Text style={styles.summarySmallLabel}>
                                        All-time recorded
                                    </Text>

                                    <Text style={styles.summarySmallValue}>
                                        {totalSteps.toLocaleString('en-IN')}
                                    </Text>
                                </View>
                            </View>
                        </View>

                        <View style={styles.historyHeading}>
                            <Text style={styles.sectionTitle}>
                                Daily Activity
                            </Text>

                            <Text style={styles.recordCount}>
                                {history.length} records
                            </Text>
                        </View>

                        {!!error && (
                            <View style={styles.errorContainer}>
                                <Text style={styles.errorText}>
                                    {error}
                                </Text>

                                <TouchableOpacity
                                    onPress={() => fetchHistory()}
                                >
                                    <Text style={styles.retryText}>
                                        Retry
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        )}
                    </>
                }

                ListEmptyComponent={
                    !error ? (
                        <View style={styles.emptyContainer}>
                            <View style={styles.emptyIcon}>
                                <Ionicons
                                    name="footsteps-outline"
                                    size={35}
                                    color="#2563EB"
                                />
                            </View>

                            <Text style={styles.emptyTitle}>
                                No Step History Yet
                            </Text>

                            <Text style={styles.emptySubtitle}>
                                Start tracking your steps. Your daily
                                activity will appear here.
                            </Text>
                        </View>
                    ) : null
                }

                ListFooterComponent={
                    history.length > 0 ? (
                        <Text style={styles.footerText}>
                            Showing your last 30 recorded days
                        </Text>
                    ) : null
                }
            />

        </View>
    );
};

export default StepHistoryScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F6F8FC',
    },

    header: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 18,
        paddingVertical: 17,
        borderBottomWidth: 1,
        borderBottomColor: '#EEF2F7',
    },

    backButton: {
        width: 40,
        height: 40,
        borderRadius: 13,
        backgroundColor: '#F1F5F9',
        alignItems: 'center',
        justifyContent: 'center',
    },

    headerTextContainer: {
        marginLeft: 13,
    },

    headerTitle: {
        fontSize: 19,
        fontWeight: '900',
        color: '#172343',
    },

    headerSubtitle: {
        fontSize: 11,
        color: '#94A3B8',
        marginTop: 3,
    },

    listContent: {
        padding: 16,
        paddingBottom: 35,
    },

    sectionTitle: {
        fontSize: 16,
        fontWeight: '900',
        color: '#172343',
    },

    summaryCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 19,
        padding: 18,
        marginTop: 13,
        marginBottom: 25,
        borderWidth: 1,
        borderColor: '#E8EEF8',
    },

    summaryMain: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 13,
    },

    summaryIcon: {
        width: 49,
        height: 49,
        borderRadius: 15,
        backgroundColor: '#2563EB',
        alignItems: 'center',
        justifyContent: 'center',
    },

    summaryLabel: {
        color: '#94A3B8',
        fontSize: 11,
        fontWeight: '600',
    },

    summaryValue: {
        color: '#172343',
        fontSize: 27,
        fontWeight: '900',
        marginTop: 3,
    },

    summaryUnit: {
        color: '#94A3B8',
        fontSize: 10,
    },

    summaryDivider: {
        height: 1,
        backgroundColor: '#EEF2F7',
        marginVertical: 17,
    },

    summaryBottom: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },

    summarySmallLabel: {
        fontSize: 10,
        color: '#94A3B8',
    },

    summarySmallValue: {
        fontSize: 16,
        fontWeight: '900',
        color: '#172343',
        marginTop: 5,
    },

    historyHeading: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 13,
    },

    recordCount: {
        fontSize: 11,
        color: '#94A3B8',
        fontWeight: '700',
    },

    historyCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 17,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#E8EEF8',
    },

    historyTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    dateSection: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },

    dateIcon: {
        width: 38,
        height: 38,
        borderRadius: 12,
        backgroundColor: '#EFF6FF',
        alignItems: 'center',
        justifyContent: 'center',
    },

    dateText: {
        fontSize: 13,
        fontWeight: '800',
        color: '#172343',
    },

    dayText: {
        fontSize: 10,
        color: '#94A3B8',
        marginTop: 3,
    },

    completedBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        backgroundColor: '#F0FDF4',
        paddingHorizontal: 9,
        paddingVertical: 6,
        borderRadius: 20,
    },

    completedText: {
        fontSize: 9,
        color: '#16A34A',
        fontWeight: '800',
    },

    percentageText: {
        fontSize: 12,
        fontWeight: '900',
        color: '#2563EB',
    },

    stepsRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
        marginTop: 19,
        marginBottom: 10,
    },

    stepsCount: {
        fontSize: 25,
        fontWeight: '900',
        color: '#172343',
    },

    goalText: {
        fontSize: 11,
        color: '#94A3B8',
        marginLeft: 5,
    },

    progressTrack: {
        height: 7,
        borderRadius: 10,
        backgroundColor: '#EAF0FA',
        overflow: 'hidden',
    },

    progressFill: {
        height: '100%',
        borderRadius: 10,
        backgroundColor: '#2563EB',
    },

    statsRow: {
        flexDirection: 'row',
        gap: 22,
        marginTop: 14,
    },

    smallStat: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },

    smallStatText: {
        fontSize: 10,
        fontWeight: '700',
        color: '#64748B',
    },

    emptyContainer: {
        alignItems: 'center',
        paddingHorizontal: 25,
        paddingVertical: 45,
    },

    emptyIcon: {
        width: 75,
        height: 75,
        borderRadius: 25,
        backgroundColor: '#EAF2FF',
        alignItems: 'center',
        justifyContent: 'center',
    },

    emptyTitle: {
        fontSize: 16,
        fontWeight: '900',
        color: '#172343',
        marginTop: 17,
    },

    emptySubtitle: {
        fontSize: 11,
        color: '#94A3B8',
        textAlign: 'center',
        lineHeight: 19,
        marginTop: 7,
    },

    footerText: {
        textAlign: 'center',
        fontSize: 10,
        color: '#94A3B8',
        marginTop: 10,
    },

    centerContainer: {
        flex: 1,
        backgroundColor: '#F6F8FC',
        justifyContent: 'center',
        alignItems: 'center',
    },

    loadingText: {
        fontSize: 12,
        color: '#64748B',
        marginTop: 12,
    },

    errorContainer: {
        backgroundColor: '#FEF2F2',
        padding: 15,
        borderRadius: 12,
        marginBottom: 15,
    },

    errorText: {
        color: '#DC2626',
        fontSize: 11,
    },

    retryText: {
        color: '#2563EB',
        fontSize: 12,
        fontWeight: '800',
        marginTop: 8,
    },
});
