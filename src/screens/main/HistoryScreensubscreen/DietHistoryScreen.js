import React, { useState, useEffect } from 'react';
import { ActivityIndicator } from 'react-native';
import API from '../../../api/api';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
    StatusBar,
} from 'react-native';

import { Ionicons } from '@react-native-vector-icons/ionicons';




const DietHistoryScreen = ({ navigation }) => {
    const [expandedDay, setExpandedDay] = useState(null);
    const [selectedPeriod, setSelectedPeriod] = useState('7 Days');

    const [weeklyData, setWeeklyData] = useState([]);
    const [summary, setSummary] = useState(null);
    const [goals, setGoals] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchWeeklyNutrition = async () => {
        try {
            setLoading(true);
            setError('');

            const response = await API.get('/nutrition/analytics/weekly');

            if (response.data.success) {
                setWeeklyData(response.data.weeklyData || []);
                setSummary(response.data.summary || null);
                setGoals(response.data.goals || null);
            }
        } catch (error) {
            console.log(
                'Weekly Nutrition Error:',
                error.response?.data || error.message
            );
            setError('Unable to load nutrition history.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWeeklyNutrition();
    }, []);

    const CALORIE_GOAL = goals?.calories || 2200;

    const average = (key) => summary
        ? Math.round(summary[
            key === 'calories' ? 'averageCalories' :
                key === 'protein' ? 'averageProtein' :
                    key === 'carbs' ? 'averageCarbs' :
                        'averageFats'
        ] || 0)
        : 0;

    const totalAboveGoal = summary?.totalAboveGoal || 0;
    const totalBelowGoal = summary?.totalBelowGoal || 0;

    const aboveDays = summary?.aboveGoalDays || 0;
    const belowDays = summary?.belowGoalDays || 0;
    const onTargetDays = summary?.onTargetDays || 0;

    const maxCalories = Math.max(
        CALORIE_GOAL,
        ...weeklyData?.map(item => item.calories || 0)
    );

    const getDayStatus = (item) => {
        if (!item.hasLog) {
            return {
                label: 'No data',
                color: '#94A3B8',
                background: '#F1F5F9',
                difference: 0,
            };
        }

        if (item.status === 'above-goal') {
            return {
                label: 'Above goal',
                color: '#F59E0B',
                background: '#FFF7E6',
                difference: item.difference,
            };
        }

        if (item.status === 'below-goal') {
            return {
                label: 'Below goal',
                color: '#2563EB',
                background: '#EAF2FF',
                difference: Math.abs(item.difference),
            };
        }

        return {
            label: 'On target',
            color: '#10B981',
            background: '#E8F9F1',
            difference: 0,
        };
    };

    const renderMacro = (label, value, target, color) => {
        const progress = Math.min(value / target, 1) * 100;

        return (
            <View style={styles.macroItem}>
                <View style={styles.macroHeader}>
                    <Text style={styles.macroLabel}>{label}</Text>
                    <Text style={styles.macroValue}>{value} g</Text>
                </View>

                <View style={styles.macroTrack}>
                    <View
                        style={[
                            styles.macroFill,
                            {
                                width: `${progress}%`,
                                backgroundColor: color,
                            },
                        ]}
                    />
                </View>
            </View>
        );
    };

    const renderMeal = (meal) => {
        const mealCalories = meal.foods.reduce(
            (sum, food) => sum + food.calories,
            0
        );
        if (loading) {
            return (
                <View style={styles.container}>
                    <ActivityIndicator
                        size="large"
                        color="#2563EB"
                        style={{ flex: 1 }}
                    />
                </View>
            );
        }

        if (error) {
            return (
                <View style={styles.container}>
                    <Text style={{ textAlign: 'center', marginTop: 40 }}>
                        {error}
                    </Text>

                    <TouchableOpacity onPress={fetchWeeklyNutrition}>
                        <Text style={{ textAlign: 'center', color: '#2563EB', marginTop: 15 }}>
                            Try Again
                        </Text>
                    </TouchableOpacity>
                </View>
            );
        }

        return (
            <View key={meal.name} style={styles.mealContainer}>
                <View style={styles.mealHeader}>
                    <Text style={styles.mealTitle}>{meal.name}</Text>
                    <Text style={styles.mealCalories}>
                        {mealCalories} kcal
                    </Text>
                </View>

                {meal?.foods?.map((food, index) => (
                    <View key={`${food.name}-${index}`} style={styles.foodRow}>
                        <View style={styles.foodDot} />

                        <View style={styles.foodInfo}>
                            <Text style={styles.foodName}>
                                {food.name}
                            </Text>
                            <Text style={styles.foodQuantity}>
                                {food.quantity}
                            </Text>
                        </View>

                        <Text style={styles.foodCalories}>
                            {food.calories} kcal
                        </Text>
                    </View>
                ))}
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <StatusBar
                backgroundColor="#F8FAFC"
                barStyle="dark-content"
            />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Ionicons
                        name="arrow-back"
                        size={23}
                        color="#172343"
                    />
                </TouchableOpacity>

                <View style={styles.headerTextContainer}>
                    <Text style={styles.headerTitle}>
                        Diet History
                    </Text>
                    <Text style={styles.headerSubtitle}>
                        Your nutrition analytics
                    </Text>
                </View>

                <View style={styles.headerIcon}>
                    <Ionicons
                        name="analytics-outline"
                        size={23}
                        color="#2563EB"
                    />
                </View>
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Period selector */}
                <View style={styles.periodContainer}>
                    {['7 Days', '30 Days'].map(period => (
                        <TouchableOpacity
                            key={period}
                            style={[
                                styles.periodButton,
                                selectedPeriod === period &&
                                styles.activePeriodButton,
                            ]}
                            onPress={() => setSelectedPeriod(period)}
                        >
                            <Text
                                style={[
                                    styles.periodText,
                                    selectedPeriod === period &&
                                    styles.activePeriodText,
                                ]}
                            >
                                {period}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Overview */}
                <View style={styles.sectionHeader}>
                    <View>
                        <Text style={styles.sectionTitle}>
                            Weekly Overview
                        </Text>
                        <Text style={styles.sectionSubtitle}>
                            Your nutrition performance
                        </Text>
                    </View>
                    <Ionicons
                        name="calendar-outline"
                        size={21}
                        color="#64748B"
                    />
                </View>

                <View style={styles.overviewGrid}>
                    <View style={styles.statCard}>
                        <View style={styles.statIconBlue}>
                            <Ionicons
                                name="flame-outline"
                                size={20}
                                color="#2563EB"
                            />
                        </View>
                        <Text style={styles.statLabel}>
                            Avg. Calories
                        </Text>
                        <Text style={styles.statValue}>
                            {average('calories').toLocaleString()}
                        </Text>
                        <Text style={styles.statUnit}>kcal / day</Text>
                    </View>

                    <View style={styles.statCard}>
                        <View style={styles.statIconGreen}>
                            <Ionicons
                                name="barbell-outline"
                                size={20}
                                color="#10B981"
                            />
                        </View>
                        <Text style={styles.statLabel}>
                            Avg. Protein
                        </Text>
                        <Text style={styles.statValue}>
                            {average('protein')} g
                        </Text>
                        <Text style={styles.statUnit}>per day</Text>
                    </View>

                    <View style={styles.statCard}>
                        <View style={styles.statIconOrange}>
                            <Ionicons
                                name="flash-outline"
                                size={20}
                                color="#F59E0B"
                            />
                        </View>
                        <Text style={styles.statLabel}>
                            Avg. Carbs
                        </Text>
                        <Text style={styles.statValue}>
                            {average('carbs')} g
                        </Text>
                        <Text style={styles.statUnit}>per day</Text>
                    </View>

                    <View style={styles.statCard}>
                        <View style={styles.statIconPurple}>
                            <Ionicons
                                name="water-outline"
                                size={20}
                                color="#8B5CF6"
                            />
                        </View>
                        <Text style={styles.statLabel}>
                            Avg. Fats
                        </Text>
                        <Text style={styles.statValue}>
                            {average('fats')} g
                        </Text>
                        <Text style={styles.statUnit}>per day</Text>
                    </View>
                </View>

                {/* Calorie Graph */}
                <View style={styles.sectionHeader}>
                    <View>
                        <Text style={styles.sectionTitle}>
                            Calorie Trends
                        </Text>
                        <Text style={styles.sectionSubtitle}>
                            Daily intake vs your {CALORIE_GOAL} kcal goal
                        </Text>
                    </View>
                </View>

                <View style={styles.chartCard}>
                    <View style={styles.chartTopRow}>
                        <View>
                            <Text style={styles.chartLabel}>
                                DAILY AVERAGE
                            </Text>
                            <Text style={styles.chartValue}>
                                {average('calories').toLocaleString()} kcal
                            </Text>
                        </View>

                        <View style={styles.goalLegend}>
                            <View style={styles.legendDot} />
                            <Text style={styles.legendText}>
                                Daily goal
                            </Text>
                        </View>
                    </View>

                    <View style={styles.chart}>
                        {weeklyData?.map(item => {
                            const barHeight = Math.max(
                                (item.calories / maxCalories) * 145,
                                4
                            );

                            const status = getDayStatus(item);

                            return (
                                <View
                                    key={item.day}
                                    style={styles.chartColumn}
                                >
                                    <Text style={styles.barValue}>
                                        {(item.calories / 1000).toFixed(1)}
                                    </Text>

                                    <View style={styles.barArea}>
                                        <View
                                            style={[
                                                styles.chartBar,
                                                {
                                                    height: barHeight,
                                                    backgroundColor:
                                                        item.calories > CALORIE_GOAL
                                                            ? '#F59E0B'
                                                            : item.calories === CALORIE_GOAL
                                                                ? '#10B981'
                                                                : '#3B82F6',
                                                },
                                            ]}
                                        />
                                    </View>

                                    <Text style={styles.chartDay}>
                                        {item.day}
                                    </Text>
                                </View>
                            );
                        })}
                    </View>

                    <View style={styles.chartFooter}>
                        <Text style={styles.chartFooterText}>
                            Blue: Below goal
                        </Text>
                        <Text style={styles.chartFooterText}>
                            Orange: Above goal
                        </Text>
                    </View>
                </View>

                {/* Goal Performance */}
                <View style={styles.sectionHeader}>
                    <View>
                        <Text style={styles.sectionTitle}>
                            Goal Performance
                        </Text>
                        <Text style={styles.sectionSubtitle}>
                            How consistent were you?
                        </Text>
                    </View>
                </View>

                <View style={styles.performanceCard}>
                    <View style={styles.performanceRow}>
                        <View style={styles.performanceInfo}>
                            <View style={styles.greenDot} />
                            <Text style={styles.performanceLabel}>
                                On target
                            </Text>
                        </View>
                        <Text style={styles.performanceCount}>
                            {onTargetDays} days
                        </Text>
                    </View>

                    <View style={styles.performanceRow}>
                        <View style={styles.performanceInfo}>
                            <View style={styles.orangeDot} />
                            <Text style={styles.performanceLabel}>
                                Above goal
                            </Text>
                        </View>
                        <Text style={styles.performanceCount}>
                            {aboveDays} days
                        </Text>
                    </View>

                    <View style={styles.performanceRow}>
                        <View style={styles.performanceInfo}>
                            <View style={styles.blueDot} />
                            <Text style={styles.performanceLabel}>
                                Below goal
                            </Text>
                        </View>
                        <Text style={styles.performanceCount}>
                            {belowDays} days
                        </Text>
                    </View>

                    <View style={styles.performanceDivider} />

                    <View style={styles.calorieDifferenceRow}>
                        <View>
                            <Text style={styles.differenceLabel}>
                                Total above goal
                            </Text>
                            <Text style={styles.differenceValue}>
                                +{totalAboveGoal.toLocaleString()} kcal
                            </Text>
                        </View>

                        <View>
                            <Text style={styles.differenceLabel}>
                                Total below goal
                            </Text>
                            <Text style={styles.differenceValue}>
                                -{totalBelowGoal.toLocaleString()} kcal
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Weekly Insights */}
                <View style={styles.sectionHeader}>
                    <View>
                        <Text style={styles.sectionTitle}>
                            Weekly Insights
                        </Text>
                        <Text style={styles.sectionSubtitle}>
                            Your nutrition summary
                        </Text>
                    </View>
                </View>

                <View style={styles.insightCard}>
                    <View style={styles.insightIcon}>
                        <Ionicons
                            name="bulb-outline"
                            size={22}
                            color="#2563EB"
                        />
                    </View>

                    <View style={styles.insightContent}>
                        <Text style={styles.insightTitle}>
                            Your weekly summary
                        </Text>

                        <Text style={styles.insightText}>
                            You consumed an average of{' '}
                            <Text style={styles.insightBold}>
                                {average('calories')} kcal
                            </Text>{' '}
                            per day against your {CALORIE_GOAL} kcal goal.
                        </Text>

                        <Text style={styles.insightText}>
                            You were above your goal on {aboveDays} days,
                            below it on {belowDays} days and exactly on
                            target on {onTargetDays} days.
                        </Text>

                        <Text style={styles.insightText}>
                            Your average protein intake was{' '}
                            <Text style={styles.insightBold}>
                                {average('protein')} g/day.
                            </Text>
                        </Text>
                    </View>
                </View>

                {/* Daily History */}
                <View style={styles.sectionHeader}>
                    <View>
                        <Text style={styles.sectionTitle}>
                            Daily History
                        </Text>
                        <Text style={styles.sectionSubtitle}>
                            Expand a day to see what you ate
                        </Text>
                    </View>
                </View>

                {weeklyData?.slice()?.reverse()?.map(item => {
                    const isExpanded = expandedDay === item.date;
                    const status = getDayStatus(item);

                    return (
                        <View
                            key={item.date}
                            style={styles.dayCard}
                        >
                            <TouchableOpacity
                                style={styles.dayHeader}
                                activeOpacity={0.8}
                                onPress={() =>
                                    setExpandedDay(
                                        isExpanded ? null : item.date
                                    )
                                }
                            >
                                <View style={styles.dayDateContainer}>
                                    <View style={styles.dayIcon}>
                                        <Ionicons
                                            name="calendar-outline"
                                            size={20}
                                            color="#2563EB"
                                        />
                                    </View>

                                    <View style={styles.dayInfo}>
                                        <Text style={styles.dayName}>
                                            {item.day}, {item.date}
                                        </Text>
                                        <Text style={styles.dayCalories}>
                                            {item.calories.toLocaleString()} kcal consumed
                                        </Text>
                                    </View>
                                </View>

                                <View style={styles.dayRight}>
                                    <View
                                        style={[
                                            styles.statusBadge,
                                            { backgroundColor: status.background },
                                        ]}
                                    >
                                        <Text
                                            style={[
                                                styles.statusText,
                                                { color: status.color },
                                            ]}
                                        >
                                            {status.label}
                                        </Text>
                                    </View>

                                    <Ionicons
                                        name={
                                            isExpanded
                                                ? 'chevron-up'
                                                : 'chevron-down'
                                        }
                                        size={20}
                                        color="#64748B"
                                        style={{ marginTop: 8 }}
                                    />
                                </View>
                            </TouchableOpacity>

                            {isExpanded && (
                                <View style={styles.expandedContent}>
                                    <View style={styles.dayMacroRow}>
                                        <View style={styles.dayMacro}>
                                            <Text style={styles.dayMacroLabel}>
                                                Protein
                                            </Text>
                                            <Text style={styles.dayMacroValue}>
                                                {item.protein} g
                                            </Text>
                                        </View>

                                        <View style={styles.dayMacro}>
                                            <Text style={styles.dayMacroLabel}>
                                                Carbs
                                            </Text>
                                            <Text style={styles.dayMacroValue}>
                                                {item.carbs} g
                                            </Text>
                                        </View>

                                        <View style={styles.dayMacro}>
                                            <Text style={styles.dayMacroLabel}>
                                                Fats
                                            </Text>
                                            <Text style={styles.dayMacroValue}>
                                                {item.fats} g
                                            </Text>
                                        </View>
                                    </View>

                                    <View style={styles.dayDifference}>
                                        <Text style={styles.dayDifferenceText}>
                                            {status.difference === 0
                                                ? 'You met your calorie goal.'
                                                : `${status.difference} kcal ${item.calories > CALORIE_GOAL
                                                    ? 'above'
                                                    : 'below'
                                                } your daily goal.`}
                                        </Text>
                                    </View>

                                    {item?.meals?.map(renderMeal)}
                                </View>
                            )}
                        </View>
                    );
                })}

                <Text style={styles.footerText}>
                    Stay consistent. Small daily improvements create
                    long-term results.
                </Text>
            </ScrollView>
        </View>
    );
};

export default DietHistoryScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },

    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 15,
        paddingBottom: 18,
    },

    backButton: {
        width: 42,
        height: 42,
        borderRadius: 14,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#E8EDF5',
    },

    headerTextContainer: {
        flex: 1,
        marginLeft: 14,
    },

    headerTitle: {
        fontSize: 20,
        fontWeight: '800',
        color: '#172343',
    },

    headerSubtitle: {
        fontSize: 12,
        color: '#64748B',
        marginTop: 3,
    },

    headerIcon: {
        width: 42,
        height: 42,
        borderRadius: 14,
        backgroundColor: '#EAF2FF',
        alignItems: 'center',
        justifyContent: 'center',
    },

    scrollContent: {
        paddingHorizontal: 20,
        paddingBottom: 35,
    },

    periodContainer: {
        flexDirection: 'row',
        backgroundColor: '#E9EEF5',
        padding: 4,
        borderRadius: 13,
        marginBottom: 25,
    },

    periodButton: {
        flex: 1,
        paddingVertical: 11,
        alignItems: 'center',
        borderRadius: 10,
    },

    activePeriodButton: {
        backgroundColor: '#FFFFFF',
        elevation: 2,
    },

    periodText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#64748B',
    },

    activePeriodText: {
        color: '#2563EB',
        fontWeight: '800',
    },

    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 14,
        marginTop: 8,
    },

    sectionTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: '#172343',
    },

    sectionSubtitle: {
        fontSize: 12,
        color: '#64748B',
        marginTop: 4,
    },

    overviewGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: 24,
    },

    statCard: {
        width: '48.5%',
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        padding: 15,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#EEF2F7',
    },

    statIconBlue: {
        width: 36,
        height: 36,
        borderRadius: 11,
        backgroundColor: '#EAF2FF',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
    },

    statIconGreen: {
        width: 36,
        height: 36,
        borderRadius: 11,
        backgroundColor: '#E8F9F1',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
    },

    statIconOrange: {
        width: 36,
        height: 36,
        borderRadius: 11,
        backgroundColor: '#FFF7E6',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
    },

    statIconPurple: {
        width: 36,
        height: 36,
        borderRadius: 11,
        backgroundColor: '#F3EFFF',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
    },

    statLabel: {
        fontSize: 12,
        color: '#64748B',
        fontWeight: '600',
    },

    statValue: {
        fontSize: 23,
        color: '#172343',
        fontWeight: '800',
        marginTop: 5,
    },

    statUnit: {
        fontSize: 11,
        color: '#94A3B8',
        marginTop: 2,
    },

    chartCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 18,
        marginBottom: 25,
        borderWidth: 1,
        borderColor: '#EEF2F7',
    },

    chartTopRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    chartLabel: {
        fontSize: 10,
        color: '#94A3B8',
        fontWeight: '700',
        letterSpacing: 1,
    },

    chartValue: {
        fontSize: 24,
        color: '#172343',
        fontWeight: '800',
        marginTop: 5,
    },

    goalLegend: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    legendDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#10B981',
        marginRight: 6,
    },

    legendText: {
        fontSize: 11,
        color: '#64748B',
    },

    chart: {
        height: 190,
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        marginTop: 20,
        paddingBottom: 5,
    },

    chartColumn: {
        flex: 1,
        alignItems: 'center',
        height: '100%',
        justifyContent: 'flex-end',
    },

    barValue: {
        fontSize: 10,
        fontWeight: '700',
        color: '#64748B',
        marginBottom: 8,
    },

    barArea: {
        height: 145,
        width: '60%',
        justifyContent: 'flex-end',
        alignItems: 'center',
    },

    chartBar: {
        width: '100%',
        borderTopLeftRadius: 7,
        borderTopRightRadius: 7,
    },

    chartDay: {
        fontSize: 11,
        color: '#64748B',
        fontWeight: '600',
        marginTop: 9,
    },

    chartFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        borderTopWidth: 1,
        borderTopColor: '#EEF2F7',
        paddingTop: 13,
        marginTop: 12,
    },

    chartFooterText: {
        fontSize: 10,
        color: '#64748B',
    },

    performanceCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        padding: 18,
        marginBottom: 25,
        borderWidth: 1,
        borderColor: '#EEF2F7',
    },

    performanceRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 16,
    },

    performanceInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    greenDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#10B981',
        marginRight: 10,
    },

    orangeDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#F59E0B',
        marginRight: 10,
    },

    blueDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#3B82F6',
        marginRight: 10,
    },

    performanceLabel: {
        fontSize: 13,
        color: '#475569',
        fontWeight: '600',
    },

    performanceCount: {
        fontSize: 13,
        color: '#172343',
        fontWeight: '800',
    },

    performanceDivider: {
        height: 1,
        backgroundColor: '#EEF2F7',
        marginVertical: 5,
        marginBottom: 18,
    },

    calorieDifferenceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },

    differenceLabel: {
        fontSize: 11,
        color: '#64748B',
    },

    differenceValue: {
        fontSize: 17,
        fontWeight: '800',
        color: '#172343',
        marginTop: 5,
    },

    insightCard: {
        flexDirection: 'row',
        backgroundColor: '#EAF2FF',
        borderRadius: 18,
        padding: 16,
        marginBottom: 25,
    },

    insightIcon: {
        width: 38,
        height: 38,
        borderRadius: 12,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },

    insightContent: {
        flex: 1,
    },

    insightTitle: {
        fontSize: 14,
        fontWeight: '800',
        color: '#172343',
        marginBottom: 9,
    },

    insightText: {
        fontSize: 12,
        lineHeight: 19,
        color: '#475569',
        marginBottom: 7,
    },

    insightBold: {
        fontWeight: '800',
        color: '#2563EB',
    },

    dayCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#EEF2F7',
        overflow: 'hidden',
    },

    dayHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 15,
    },

    dayDateContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },

    dayIcon: {
        width: 42,
        height: 42,
        borderRadius: 13,
        backgroundColor: '#EAF2FF',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 11,
    },

    dayInfo: {
        flex: 1,
    },

    dayName: {
        fontSize: 13,
        fontWeight: '800',
        color: '#172343',
    },

    dayCalories: {
        fontSize: 11,
        color: '#64748B',
        marginTop: 5,
    },

    dayRight: {
        alignItems: 'flex-end',
        marginLeft: 5,
    },

    statusBadge: {
        paddingHorizontal: 9,
        paddingVertical: 6,
        borderRadius: 8,
    },

    statusText: {
        fontSize: 10,
        fontWeight: '800',
    },

    expandedContent: {
        borderTopWidth: 1,
        borderTopColor: '#EEF2F7',
        padding: 15,
    },

    dayMacroRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 15,
    },

    dayMacro: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 12,
        backgroundColor: '#F8FAFC',
        borderRadius: 12,
        marginHorizontal: 3,
    },

    dayMacroLabel: {
        fontSize: 11,
        color: '#64748B',
    },

    dayMacroValue: {
        fontSize: 15,
        fontWeight: '800',
        color: '#172343',
        marginTop: 5,
    },

    dayDifference: {
        backgroundColor: '#F8FAFC',
        padding: 11,
        borderRadius: 10,
        marginBottom: 15,
    },

    dayDifferenceText: {
        fontSize: 12,
        fontWeight: '600',
        color: '#475569',
    },

    mealContainer: {
        marginTop: 8,
        marginBottom: 12,
    },

    mealHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },

    mealTitle: {
        fontSize: 13,
        fontWeight: '800',
        color: '#172343',
    },

    mealCalories: {
        fontSize: 11,
        fontWeight: '700',
        color: '#2563EB',
    },

    foodRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8,
    },

    foodDot: {
        width: 7,
        height: 7,
        borderRadius: 4,
        backgroundColor: '#94A3B8',
        marginRight: 10,
    },

    foodInfo: {
        flex: 1,
    },

    foodName: {
        fontSize: 12,
        fontWeight: '600',
        color: '#334155',
    },

    foodQuantity: {
        fontSize: 10,
        color: '#94A3B8',
        marginTop: 3,
    },

    foodCalories: {
        fontSize: 11,
        fontWeight: '700',
        color: '#475569',
    },

    footerText: {
        fontSize: 11,
        color: '#94A3B8',
        textAlign: 'center',
        lineHeight: 18,
        marginTop: 15,
        marginBottom: 10,
    },
});
