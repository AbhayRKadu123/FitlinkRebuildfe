
// import React, { useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
    StatusBar,
    Alert,
    TextInput,
} from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import React, { useState, useEffect } from 'react';
import API from '../../../api/api';
import Toast from 'react-native-toast-message';
// import RefreshControl from 'react-native/Libraries/Components/RefreshControl/RefreshControl';
// import Ionicons from 'react-native-vector-icons/Ionicons';
import {
  // ScrollView,
  RefreshControl,
} from 'react-native';
const MyGoalScreen = ({ navigation }) => {

    const [refreshing, setRefreshing] = useState(false);
    const [goal, setGoal] = useState('Build Muscle');
    const [currentWeight, setCurrentWeight] = useState('68');
    const [targetWeight, setTargetWeight] = useState('72');
    const [weeklyGoal, setWeeklyGoal] = useState(5);

    const [isEditing, setIsEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [originalGoals, setOriginalGoals] = useState(null);
   
    const goalOptions = [
        {
            title: 'Lose Weight',
            subtitle: 'Reduce body fat and get lean',
            icon: 'trending-down-outline',
        },
        {
            title: 'Build Muscle',
            subtitle: 'Gain muscle and strength',
            icon: 'barbell-outline',
        },
        {
            title: 'Maintain Weight',
            subtitle: 'Maintain your current physique',
            icon: 'fitness-outline',
        },
        {
            title: 'Improve Fitness',
            subtitle: 'Improve endurance and performance',
            icon: 'heart-outline',
        },
    ];

    useEffect(() => {
        fetchUserGoals();
    }, []);

    const fetchUserGoals = async () => {
        try {
            const response = await API.get('/userinfo/me');

            const data = response.data.data;

            if (data) {
                setGoal(data.fitnessGoal);
                setCurrentWeight(String(data.currentWeight));
                setTargetWeight(String(data.targetWeight));
                setWeeklyGoal(data.weeklyWorkoutGoal);

                setOriginalGoals({
                    goal: data.fitnessGoal,
                    currentWeight: String(data.currentWeight),
                    targetWeight: String(data.targetWeight),
                    weeklyGoal: data.weeklyWorkoutGoal,
                });
            }
        } catch (error) {
            console.log(
                'Fetch goals error:',
                error.response?.data || error.message,
            );

            Toast.show({
                type: 'error',
                text1: 'Error',
                text2:
                    error.response?.data?.message ||
                    'Unable to fetch your goals.',
            });
        }
    };
 const onRefresh = () => {
        setRefreshing(true);
               setIsEditing(false);

        // fetchUserGoals
        fetchUserGoals().finally(() => setRefreshing(false));
    }
    const handleEditToggle = () => {
        if (isEditing) {
            // Restore previously saved values when cancelling
            if (originalGoals) {
                setGoal(originalGoals.goal);
                setCurrentWeight(originalGoals.currentWeight);
                setTargetWeight(originalGoals.targetWeight);
                setWeeklyGoal(originalGoals.weeklyGoal);
            }

            setIsEditing(false);
        } else {
            setIsEditing(true);
        }
    };

    const weightProgress = () => {
        const current = Number(currentWeight);
        const target = Number(targetWeight);

        if (!current || !target || current === target) {
            return 0;
        }

        return Math.min(Math.abs(current - target) / 10, 1);
    };

    const handleSave = async () => {
        if (
            !currentWeight.trim() ||
            !targetWeight.trim() ||
            !Number.isFinite(Number(currentWeight)) ||
            !Number.isFinite(Number(targetWeight)) ||
            Number(currentWeight) <= 0 ||
            Number(targetWeight) <= 0
        ) {
            Toast.show({
                type: 'error',
                text1: 'Invalid Weight',
                text2: 'Please enter valid weight values.',
            });
            return;
        }

        if (
            !Number.isInteger(weeklyGoal) ||
            weeklyGoal < 1 ||
            weeklyGoal > 7
        ) {
            Toast.show({
                type: 'error',
                text1: 'Invalid Workout Goal',
                text2: 'Weekly goal must be between 1 and 7.',
            });
            return;
        }

        try {
            setIsSaving(true);

            const payload = {
                fitnessGoal: goal,
                currentWeight: Number(currentWeight),
                targetWeight: Number(targetWeight),
                weeklyWorkoutGoal: weeklyGoal,
            };

            const response = await API.put('/userinfo/update', payload);

            if (response.data.success) {
                setOriginalGoals({
                    goal,
                    currentWeight,
                    targetWeight,
                    weeklyGoal,
                });

                setIsEditing(false);

                Toast.show({
                    type: 'success',
                    text1: 'Goal Updated',
                    text2: 'Your fitness goals have been saved successfully.',
                });
            }
        } catch (error) {
            console.log(
                'Update goals error:',
                error.response?.data || error.message,
            );

            Toast.show({
                type: 'error',
                text1: 'Update Failed',
                text2:
                    error.response?.data?.message ||
                    'Unable to update your goals.',
            });
        } finally {
            setIsSaving(false);
        }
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

                <Text style={styles.headerTitle}>
                    My Goal
                </Text>

                <TouchableOpacity
                    style={styles.headerAction}
                    onPress={handleEditToggle}
                >
                    <Ionicons
                        name={isEditing ? 'close-outline' : 'create-outline'}
                        size={22}
                        color="#2563EB"
                    />
                </TouchableOpacity>
            </View>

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

                {/* Main Goal Card */}
                <View style={styles.goalCard}>
                    <View style={styles.goalCardTop}>
                        <View style={styles.goalIconContainer}>
                            <Ionicons
                                name="flag-outline"
                                size={28}
                                color="#FFFFFF"
                            />
                        </View>

                        <View style={styles.activeBadge}>
                            <View style={styles.activeDot} />
                            <Text style={styles.activeText}>
                                ACTIVE GOAL
                            </Text>
                        </View>
                    </View>

                    <Text style={styles.goalCardLabel}>
                        YOUR FITNESS GOAL
                    </Text>

                    <Text style={styles.goalCardTitle}>
                        {goal}
                    </Text>

                    <Text style={styles.goalCardSubtitle}>
                        Stay consistent. Keep progressing.
                    </Text>

                    <View style={styles.goalCardDivider} />

                    <View style={styles.goalStatsRow}>
                        <View>
                            <Text style={styles.goalStatLabel}>
                                Current Weight
                            </Text>

                            <Text style={styles.goalStatValue}>
                                {currentWeight} kg
                            </Text>
                        </View>

                        <View style={styles.goalStatDivider} />

                        <View>
                            <Text style={styles.goalStatLabel}>
                                Target Weight
                            </Text>

                            <Text style={styles.goalStatValue}>
                                {targetWeight} kg
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Goal Selection */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>
                        Fitness Goal
                    </Text>

                    <Text style={styles.sectionSubtitle}>
                        Choose your focus
                    </Text>
                </View>

                <View style={styles.goalOptionsContainer}>
                    {goalOptions.map((item) => {
                        const selected = goal === item.title;

                        return (
                            <TouchableOpacity
                                key={item.title}
                                style={[
                                    styles.goalOption,
                                    selected && styles.selectedGoalOption,
                                ]}
                                activeOpacity={0.85}
                                disabled={!isEditing}
                                onPress={() => setGoal(item.title)}
                            >
                                <View
                                    style={[
                                        styles.optionIcon,
                                        selected && styles.selectedOptionIcon,
                                    ]}
                                >
                                    <Ionicons
                                        name={item.icon}
                                        size={23}
                                        color={selected ? '#FFFFFF' : '#64748B'}
                                    />
                                </View>

                                <View style={styles.optionInfo}>
                                    <Text
                                        style={[
                                            styles.optionTitle,
                                            selected && styles.selectedOptionTitle,
                                        ]}
                                    >
                                        {item.title}
                                    </Text>

                                    <Text style={styles.optionSubtitle}>
                                        {item.subtitle}
                                    </Text>
                                </View>

                                <View
                                    style={[
                                        styles.radioOuter,
                                        selected && styles.radioSelected,
                                    ]}
                                >
                                    {selected && (
                                        <View style={styles.radioInner} />
                                    )}
                                </View>
                            </TouchableOpacity>
                        );
                    })}
                </View>

                {/* Weight Goal */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>
                        Weight Goal
                    </Text>
                </View>

                <View style={styles.card}>
                    <View style={styles.weightInputsRow}>
                        <View style={styles.weightInputContainer}>
                            <Text style={styles.inputLabel}>
                                Current Weight
                            </Text>

                            <View style={styles.weightInputBox}>
                                <TextInput
                                    style={styles.weightInput}
                                    value={currentWeight}
                                    onChangeText={setCurrentWeight}
                                    keyboardType="decimal-pad"
                                    editable={isEditing}
                                    maxLength={5}
                                />

                                <Text style={styles.weightUnit}>
                                    kg
                                </Text>
                            </View>
                        </View>

                        <View style={styles.weightArrow}>
                            <Ionicons
                                name="arrow-forward"
                                size={20}
                                color="#94A3B8"
                            />
                        </View>

                        <View style={styles.weightInputContainer}>
                            <Text style={styles.inputLabel}>
                                Target Weight
                            </Text>

                            <View style={styles.weightInputBox}>
                                <TextInput
                                    style={styles.weightInput}
                                    value={targetWeight}
                                    onChangeText={setTargetWeight}
                                    keyboardType="decimal-pad"
                                    editable={isEditing}
                                    maxLength={5}
                                />

                                <Text style={styles.weightUnit}>
                                    kg
                                </Text>
                            </View>
                        </View>
                    </View>

                    <View style={styles.weightProgressHeader}>
                        <Text style={styles.progressLabel}>
                            Goal Progress
                        </Text>

                        <Text style={styles.progressPercentage}>
                            {Math.round(weightProgress() * 100)}%
                        </Text>
                    </View>

                    <View style={styles.progressBackground}>
                        <View
                            style={[
                                styles.progressFill,
                                {
                                    width: `${weightProgress() * 100}%`,
                                },
                            ]}
                        />
                    </View>

                    <Text style={styles.progressCaption}>
                        Progress shown with dummy data
                    </Text>
                </View>

                {/* Weekly Workout Goal */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>
                        Weekly Workout Goal
                    </Text>
                </View>

                <View style={styles.card}>
                    <View style={styles.weeklyGoalTop}>
                        <View style={styles.weeklyGoalIcon}>
                            <Ionicons
                                name="calendar-outline"
                                size={23}
                                color="#2563EB"
                            />
                        </View>

                        <View style={styles.weeklyGoalInfo}>
                            <Text style={styles.weeklyGoalTitle}>
                                Workouts per week
                            </Text>

                            <Text style={styles.weeklyGoalSubtitle}>
                                Set your weekly training target
                            </Text>
                        </View>
                    </View>

                    <View style={styles.weeklyGoalSelector}>
                        <TouchableOpacity
                            style={styles.goalChangeButton}
                            disabled={!isEditing || weeklyGoal <= 1}
                            onPress={() => setWeeklyGoal(prev => prev - 1)}
                        >
                            <Ionicons
                                name="remove"
                                size={23}
                                color="#2563EB"
                            />
                        </TouchableOpacity>

                        <View style={styles.weeklyGoalValueContainer}>
                            <Text style={styles.weeklyGoalValue}>
                                {weeklyGoal}
                            </Text>

                            <Text style={styles.weeklyGoalUnit}>
                                days / week
                            </Text>
                        </View>

                        <TouchableOpacity
                            style={styles.goalChangeButton}
                            disabled={!isEditing || weeklyGoal >= 7}
                            onPress={() => setWeeklyGoal(prev => prev + 1)}
                        >
                            <Ionicons
                                name="add"
                                size={23}
                                color="#2563EB"
                            />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Save Button */}
                {isEditing && (
                    <TouchableOpacity
                        style={styles.saveButton}
                        onPress={handleSave}
                        activeOpacity={0.85}
                        disabled={isSaving}
                    >
                        <Ionicons
                            name="checkmark-circle-outline"
                            size={21}
                            color="#FFFFFF"
                        />

                        <Text style={styles.saveButtonText}>
                            {isSaving ? 'Saving...' : 'Save My Goals'}
                        </Text>
                    </TouchableOpacity>
                )}

                <Text style={styles.footerText}>
                    Small daily efforts lead to big results.
                    Keep showing up for yourself.
                </Text>

            </ScrollView>
        </View>
    );
};

export default MyGoalScreen;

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

    headerTitle: {
        flex: 1,
        fontSize: 20,
        fontWeight: '700',
        color: '#172343',
        marginLeft: 14,
    },

    headerAction: {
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

    goalCard: {
        backgroundColor: '#2563EB',
        borderRadius: 24,
        padding: 22,
        marginBottom: 28,
    },

    goalCardTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 25,
    },

    goalIconContainer: {
        width: 56,
        height: 56,
        borderRadius: 18,
        backgroundColor: 'rgba(255,255,255,0.18)',
        alignItems: 'center',
        justifyContent: 'center',
    },

    activeBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.15)',
        paddingHorizontal: 11,
        paddingVertical: 7,
        borderRadius: 20,
    },

    activeDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#86EFAC',
        marginRight: 7,
    },

    activeText: {
        fontSize: 10,
        fontWeight: '700',
        color: '#FFFFFF',
        letterSpacing: 0.5,
    },

    goalCardLabel: {
        fontSize: 11,
        fontWeight: '700',
        color: '#DCE8FF',
        letterSpacing: 1,
    },

    goalCardTitle: {
        fontSize: 27,
        fontWeight: '800',
        color: '#FFFFFF',
        marginTop: 8,
    },

    goalCardSubtitle: {
        fontSize: 13,
        color: '#DCE8FF',
        marginTop: 5,
    },

    goalCardDivider: {
        height: 1,
        backgroundColor: 'rgba(255,255,255,0.2)',
        marginVertical: 22,
    },

    goalStatsRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    goalStatDivider: {
        width: 1,
        height: 38,
        backgroundColor: 'rgba(255,255,255,0.25)',
        marginHorizontal: 28,
    },

    goalStatLabel: {
        fontSize: 11,
        color: '#DCE8FF',
    },

    goalStatValue: {
        fontSize: 19,
        fontWeight: '700',
        color: '#FFFFFF',
        marginTop: 6,
    },

    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 14,
    },

    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#172343',
    },

    sectionSubtitle: {
        fontSize: 12,
        color: '#64748B',
    },

    goalOptionsContainer: {
        marginBottom: 28,
    },

    goalOption: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        padding: 15,
        marginBottom: 11,
        borderWidth: 1,
        borderColor: '#EEF2F7',
    },

    selectedGoalOption: {
        borderColor: '#2563EB',
        backgroundColor: '#F3F7FF',
    },

    optionIcon: {
        width: 46,
        height: 46,
        borderRadius: 14,
        backgroundColor: '#F1F5F9',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 13,
    },

    selectedOptionIcon: {
        backgroundColor: '#2563EB',
    },

    optionInfo: {
        flex: 1,
    },

    optionTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: '#172343',
    },

    selectedOptionTitle: {
        color: '#2563EB',
    },

    optionSubtitle: {
        fontSize: 11,
        color: '#64748B',
        marginTop: 5,
    },

    radioOuter: {
        width: 21,
        height: 21,
        borderRadius: 11,
        borderWidth: 1.5,
        borderColor: '#CBD5E1',
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: 8,
    },

    radioSelected: {
        borderColor: '#2563EB',
    },

    radioInner: {
        width: 11,
        height: 11,
        borderRadius: 6,
        backgroundColor: '#2563EB',
    },

    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 18,
        marginBottom: 28,
        borderWidth: 1,
        borderColor: '#EEF2F7',
    },

    weightInputsRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    weightInputContainer: {
        flex: 1,
    },

    inputLabel: {
        fontSize: 11,
        color: '#64748B',
        marginBottom: 9,
    },

    weightInputBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F8FAFC',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 13,
        paddingHorizontal: 10,
    },

    weightInput: {
        flex: 1,
        height: 46,
        fontSize: 17,
        fontWeight: '700',
        color: '#172343',
        padding: 0,
    },

    weightUnit: {
        fontSize: 12,
        color: '#64748B',
        fontWeight: '600',
    },

    weightArrow: {
        paddingHorizontal: 12,
        paddingTop: 20,
    },

    weightProgressHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 25,
        marginBottom: 12,
    },

    progressLabel: {
        fontSize: 12,
        fontWeight: '600',
        color: '#475569',
    },

    progressPercentage: {
        fontSize: 12,
        fontWeight: '700',
        color: '#2563EB',
    },

    progressBackground: {
        height: 8,
        backgroundColor: '#E9EEF5',
        borderRadius: 10,
        overflow: 'hidden',
    },

    progressFill: {
        height: 8,
        backgroundColor: '#2563EB',
        borderRadius: 10,
    },

    progressCaption: {
        fontSize: 10,
        color: '#94A3B8',
        marginTop: 9,
    },

    weeklyGoalTop: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    weeklyGoalIcon: {
        width: 46,
        height: 46,
        borderRadius: 14,
        backgroundColor: '#EAF2FF',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 13,
    },

    weeklyGoalInfo: {
        flex: 1,
    },

    weeklyGoalTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: '#172343',
    },

    weeklyGoalSubtitle: {
        fontSize: 11,
        color: '#64748B',
        marginTop: 5,
    },

    weeklyGoalSelector: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#F8FAFC',
        borderRadius: 16,
        padding: 12,
        marginTop: 20,
    },

    goalChangeButton: {
        width: 42,
        height: 42,
        borderRadius: 13,
        backgroundColor: '#EAF2FF',
        alignItems: 'center',
        justifyContent: 'center',
    },

    weeklyGoalValueContainer: {
        alignItems: 'center',
    },

    weeklyGoalValue: {
        fontSize: 25,
        fontWeight: '800',
        color: '#172343',
    },

    weeklyGoalUnit: {
        fontSize: 11,
        color: '#64748B',
        marginTop: 3,
    },

    saveButton: {
        height: 54,
        backgroundColor: '#2563EB',
        borderRadius: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
    },

    saveButtonText: {
        fontSize: 15,
        fontWeight: '700',
        color: '#FFFFFF',
    },

    footerText: {
        fontSize: 12,
        color: '#94A3B8',
        textAlign: 'center',
        lineHeight: 19,
        marginTop: 18,
        paddingHorizontal: 15,
    },
});
