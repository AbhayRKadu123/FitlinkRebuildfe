
import React, { useState, useEffect, useRef } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Alert,
} from 'react-native';

import { Ionicons } from '@react-native-vector-icons/ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';

import API from '../api/api'; // Adjust this path to your API file

import {
    startStepTracking,
    stopStepTracking,
    checkSensorAvailability,
} from '../services/stepCounterService';

const DAILY_GOAL = 10000;
const STEP_LENGTH = 0.0007;

const getLocalDateKey = () => {
    const date = new Date();

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
};

const StepCounterCard = ({ navigation }) => {
    const [steps, setSteps] = useState(0);
    const [available, setAvailable] = useState(null);
    const [tracking, setTracking] = useState(false);
    const [error, setError] = useState('');

    const subscriptionRef = useRef(null);
    const baselineRef = useRef(null);
    const activeDateRef = useRef(null);
    const savedStepsRef = useRef(0);

    const progress = Math.min((steps / DAILY_GOAL) * 100, 100);
    const distance = (steps * STEP_LENGTH).toFixed(2);
    const calories = Math.round(steps * 0.04);
    const remaining = Math.max(DAILY_GOAL - steps, 0);

    // Check sensor and load today's saved steps
    useEffect(() => {
        let mounted = true;

        const initialize = async () => {
            try {
                const sensorAvailable = await checkSensorAvailability();

                if (mounted) {
                    setAvailable(sensorAvailable);
                }

                const today = getLocalDateKey();

                const response = await API.get('/steps/today', {
                    params: { date: today },
                });

                const savedSteps =
                    response.data.data.steps || 0;

                if (mounted) {
                    savedStepsRef.current = savedSteps;
                    setSteps(savedSteps);
                }
            } catch (err) {
                if (mounted) {
                    setError(
                        err.response?.data?.message || err.message
                    );
                }
            }
        };

        initialize();

        return () => {
            mounted = false;

            if (subscriptionRef.current) {
                subscriptionRef.current.remove();
                subscriptionRef.current = null;
                stopStepTracking().catch(() => { });
            }
        };
    }, []);

    // Start tracking
    const handleStartTracking = async () => {
        try {
            setError('');

            if (subscriptionRef.current) return;

            const today = getLocalDateKey();

            // Get today's saved steps from backend
            const response = await API.get('/steps/today', {
                params: { date: today },
            });

            const savedSteps = response.data.data.steps || 0;

            savedStepsRef.current = savedSteps;
            setSteps(savedSteps);

            // Load today's sensor baseline
            const baselineKey = `stepBaseline_${today}`;
            const storedBaseline = await AsyncStorage.getItem(baselineKey);

            baselineRef.current =
                storedBaseline !== null
                    ? Number(storedBaseline)
                    : null;

            activeDateRef.current = today;

            const subscription = await startStepTracking(
                async (sensorTotal) => {
                    const currentDate = getLocalDateKey();

                    // Reset baseline when a new day begins
                    if (activeDateRef.current !== currentDate) {
                        baselineRef.current = sensorTotal;
                        activeDateRef.current = currentDate;
                        savedStepsRef.current = 0;

                        await AsyncStorage.setItem(
                            `stepBaseline_${currentDate}`,
                            String(sensorTotal)
                        );

                        setSteps(0);
                        return;
                    }

                    // First reading of the day
                    if (baselineRef.current === null) {
                        baselineRef.current =
                            sensorTotal - savedStepsRef.current;

                        await AsyncStorage.setItem(
                            baselineKey,
                            String(baselineRef.current)
                        );
                    }

                    const dailySteps = Math.max(
                        0,
                        Math.floor(sensorTotal - baselineRef.current)
                    );

                    setSteps(dailySteps);
                }
            );

            subscriptionRef.current = subscription;
            setTracking(true);

        } catch (err) {
            console.log('Step tracking error:', err);
            // Alert.alert(err)

            setError(
                err.response?.data?.message || err.message
            );
        }
    };

    // Stop tracking
    const handleStopTracking = async () => {
        try {
            await stopStepTracking(subscriptionRef.current);

            subscriptionRef.current = null;
            setTracking(false);

        } catch (err) {
            setError(err.message);
        }
    };

    // Save steps to backend whenever the count changes
    useEffect(() => {
        const date = getLocalDateKey();

        const timer = setTimeout(async () => {
            try {
                await API.post('/steps/sync', {
                    date,
                    steps,
                    goal: DAILY_GOAL,
                });
            } catch (err) {
                console.log(
                    'Step sync error:',
                    err.response?.data || err.message
                );
            }
        }, 2000);

        return () => clearTimeout(timer);
    }, [steps]);

    return (
        <View style={styles.card}>

            {/* Card Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.title}>Daily Steps</Text>
                    <Text style={styles.subtitle}>
                        Your daily activity
                    </Text>
                </View>

                <View style={styles.headerIcon}>
                    <Ionicons
                        name="footsteps"
                        size={23}
                        color="#2563EB"
                    />
                </View>
            </View>

            {/* Steps */}
            <View style={styles.stepsRow}>
                <View>
                    <Text style={styles.stepsNumber}>
                        {steps.toLocaleString('en-IN')}
                    </Text>

                    <Text style={styles.stepsLabel}>
                        Steps taken today
                    </Text>
                </View>

                <View style={styles.goalCircle}>
                    <Ionicons
                        name="trophy-outline"
                        size={27}
                        color="#2563EB"
                    />
                    <Text style={styles.goalCircleText}>
                        {Math.round(progress)}%
                    </Text>
                </View>
            </View>

            {/* Progress */}
            <View style={styles.progressHeader}>
                <Text style={styles.progressLabel}>
                    Daily goal
                </Text>

                <Text style={styles.progressValue}>
                    {DAILY_GOAL.toLocaleString('en-IN')} steps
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

            <Text style={styles.remainingText}>
                {remaining.toLocaleString('en-IN')} steps remaining
            </Text>

            {/* Statistics */}
            <View style={styles.statsRow}>
                <View style={styles.statItem}>
                    <Ionicons
                        name="navigate-outline"
                        size={19}
                        color="#2563EB"
                    />
                    <Text style={styles.statValue}>
                        {distance} km
                    </Text>
                    <Text style={styles.statLabel}>
                        Distance
                    </Text>
                </View>

                <View style={styles.statDivider} />

                <View style={styles.statItem}>
                    <Ionicons
                        name="flame-outline"
                        size={19}
                        color="#F97316"
                    />
                    <Text style={styles.statValue}>
                        {calories} kcal
                    </Text>
                    <Text style={styles.statLabel}>
                        Calories
                    </Text>
                </View>

                <View style={styles.statDivider} />

                <View style={styles.statItem}>
                    <Ionicons
                        name="hardware-chip-outline"
                        size={19}
                        color="#16A34A"
                    />
                    <Text style={styles.statValue}>
                        {available === null
                            ? 'Checking'
                            : available
                                ? 'Ready'
                                : 'Offline'}
                    </Text>
                    <Text style={styles.statLabel}>
                        Sensor
                    </Text>
                </View>
            </View>

            {/* Tracking Button */}
            <TouchableOpacity
                activeOpacity={0.85}
                disabled={!available || available === null}
                onPress={
                    tracking
                        ? handleStopTracking
                        : handleStartTracking
                }
                style={[
                    styles.trackingButton,
                    tracking && styles.stopButton,
                    (!available || available === null) &&
                    styles.disabledButton,
                ]}
            >
                <Ionicons
                    name={tracking ? 'pause' : 'play'}
                    size={18}
                    color="#FFFFFF"
                />

                <Text style={styles.trackingButtonText}>
                    {tracking ? 'Stop Tracking' : 'Start Tracking'}
                </Text>
            </TouchableOpacity>
            <TouchableOpacity
                style={styles.historyButton}
                onPress={() => navigation.navigate('StepHistory')}
            >
                <Text style={styles.historyButtonText}>
                    View Step History
                </Text>

                <Ionicons
                    name="chevron-forward"
                    size={17}
                    color="#2563EB"
                />
            </TouchableOpacity>

            {!!error && (
                <Text style={styles.errorText}>
                    {error}
                </Text>
            )}

        </View>
    );
};

export default StepCounterCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 18,
        borderWidth: 1,
        borderColor: '#E8EEF8',
        elevation: 3,
        shadowColor: '#172343',
        shadowOpacity: 0.06,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 4 },
        marginVertical: 10,
    },

    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    title: {
        fontSize: 17,
        fontWeight: '900',
        color: '#172343',
    },

    subtitle: {
        fontSize: 11,
        color: '#94A3B8',
        marginTop: 4,
    },

    headerIcon: {
        width: 43,
        height: 43,
        borderRadius: 14,
        backgroundColor: '#EAF2FF',
        alignItems: 'center',
        justifyContent: 'center',
    },

    stepsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 24,
    },

    stepsNumber: {
        fontSize: 39,
        fontWeight: '900',
        color: '#172343',
        letterSpacing: -1,
    },

    stepsLabel: {
        fontSize: 11,
        color: '#94A3B8',
        marginTop: 3,
    },

    goalCircle: {
        width: 69,
        height: 69,
        borderRadius: 35,
        backgroundColor: '#EFF6FF',
        borderWidth: 4,
        borderColor: '#DBEAFE',
        alignItems: 'center',
        justifyContent: 'center',
    },

    goalCircleText: {
        fontSize: 11,
        fontWeight: '900',
        color: '#2563EB',
        marginTop: 2,
    },

    progressHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 24,
        marginBottom: 9,
    },

    progressLabel: {
        fontSize: 11,
        fontWeight: '700',
        color: '#64748B',
    },

    progressValue: {
        fontSize: 11,
        fontWeight: '800',
        color: '#2563EB',
    },

    progressTrack: {
        height: 9,
        backgroundColor: '#EAF0FA',
        borderRadius: 10,
        overflow: 'hidden',
    },

    progressFill: {
        height: '100%',
        backgroundColor: '#2563EB',
        borderRadius: 10,
    },

    remainingText: {
        fontSize: 10,
        color: '#94A3B8',
        marginTop: 8,
    },

    statsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 21,
        paddingVertical: 15,
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: '#EEF2F7',
    },

    statItem: {
        flex: 1,
        alignItems: 'center',
        gap: 5,
    },

    statValue: {
        fontSize: 12,
        fontWeight: '900',
        color: '#172343',
    },

    statLabel: {
        fontSize: 10,
        color: '#94A3B8',
    },

    statDivider: {
        width: 1,
        height: 42,
        backgroundColor: '#EEF2F7',
    },

    trackingButton: {
        height: 46,
        borderRadius: 13,
        backgroundColor: '#2563EB',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 9,
        marginTop: 16,
    },

    stopButton: {
        backgroundColor: '#DC2626',
    },

    disabledButton: {
        backgroundColor: '#94A3B8',
    },

    trackingButtonText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '800',
    },

    errorText: {
        color: '#DC2626',
        fontSize: 10,
        marginTop: 10,
    },
    historyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 13,
    paddingVertical: 10,
},

historyButtonText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#2563EB',
    marginRight: 5,
},
});
