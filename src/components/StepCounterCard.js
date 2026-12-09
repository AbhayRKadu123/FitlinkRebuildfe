
import React, { useState, useEffect, useRef } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
} from 'react-native';

import { Ionicons } from '@react-native-vector-icons/ionicons';

import {
    startStepTracking,
    stopStepTracking,
    checkSensorAvailability,
} from '../services/stepCounterService';

const DAILY_GOAL = 10000;
const STEP_LENGTH = 0.0007; // Approximate distance per step in km

const StepCounterCard = () => {
    const [steps, setSteps] = useState(0);
    const [available, setAvailable] = useState(null);
    const [tracking, setTracking] = useState(false);
    const [error, setError] = useState('');

    const subscriptionRef = useRef(null);

    const progress = Math.min((steps / DAILY_GOAL) * 100, 100);
    const distance = (steps * STEP_LENGTH).toFixed(2);
    const calories = Math.round(steps * 0.04);
    const remaining = Math.max(DAILY_GOAL - steps, 0);

    useEffect(() => {
        checkSensorAvailability()
            .then(setAvailable)
            .catch(err => setError(err.message));

        return () => {
            if (subscriptionRef.current) {
                subscriptionRef.current.remove();
                subscriptionRef.current = null;
                stopStepTracking().catch(() => {});
            }
        };
    }, []);

    const startTracking = async () => {
        try {
            setError('');

            if (subscriptionRef.current) return;

            const subscription = await startStepTracking(value => {
                setSteps(value);
            });

            subscriptionRef.current = subscription;
            setTracking(true);
        } catch (err) {
            setError(err.message);
        }
    };

    const stopTracking = async () => {
        try {
            await stopStepTracking(subscriptionRef.current);
            subscriptionRef.current = null;
            setTracking(false);
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        // <ScrollView
        //     style={styles.screen}
        //     contentContainerStyle={styles.content}
        //     showsVerticalScrollIndicator={false}
        // >
        <>

            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.heading}>Step Counter</Text>
                    <Text style={styles.subHeading}>
                        Track your daily movement
                    </Text>
                </View>

                <View style={styles.headerIcon}>
                    <Ionicons
                        name="footsteps-outline"
                        size={25}
                        color="#2563EB"
                    />
                </View>
            </View>

            {/* Main Steps Card */}
            <View style={styles.mainCard}>

                <View style={styles.cardTop}>
                    <View style={styles.todayBadge}>
                        <View style={styles.todayDot} />
                        <Text style={styles.todayText}>TODAY'S ACTIVITY</Text>
                    </View>

                    <Text style={styles.goalSmall}>
                        GOAL {DAILY_GOAL.toLocaleString('en-IN')}
                    </Text>
                </View>

                <View style={styles.stepsRow}>
                    <View>
                        <Text style={styles.stepsNumber}>
                            {steps.toLocaleString('en-IN')}
                        </Text>
                        <Text style={styles.stepsCaption}>
                            Steps taken
                        </Text>
                    </View>

                    <View style={styles.stepsIconCircle}>
                        <Ionicons
                            name="footsteps"
                            size={35}
                            color="#2563EB"
                        />
                    </View>
                </View>

                {/* Progress */}
                <View style={styles.progressHeader}>
                    <Text style={styles.progressLabel}>
                        Daily progress
                    </Text>

                    <Text style={styles.progressPercent}>
                        {Math.round(progress)}%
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

                <View style={styles.goalRow}>
                    <Text style={styles.goalText}>
                        {steps.toLocaleString('en-IN')} steps
                    </Text>

                    <Text style={styles.remainingText}>
                        {remaining.toLocaleString('en-IN')} left
                    </Text>
                </View>

                <View style={styles.divider} />

                {/* Statistics */}
                <View style={styles.statsRow}>

                    <View style={styles.statItem}>
                        <View style={[styles.statIcon, { backgroundColor: '#EAF2FF' }]}>
                            <Ionicons
                                name="navigate-outline"
                                size={19}
                                color="#2563EB"
                            />
                        </View>

                        <Text style={styles.statValue}>{distance} km</Text>
                        <Text style={styles.statLabel}>Distance</Text>
                    </View>

                    <View style={styles.verticalDivider} />

                    <View style={styles.statItem}>
                        <View style={[styles.statIcon, { backgroundColor: '#FFF1E8' }]}>
                            <Ionicons
                                name="flame-outline"
                                size={19}
                                color="#F97316"
                            />
                        </View>

                        <Text style={styles.statValue}>{calories} kcal</Text>
                        <Text style={styles.statLabel}>Est. Calories</Text>
                    </View>

                </View>
            </View>

            {/* Sensor Status */}
            <View style={styles.sensorCard}>
                <View style={styles.sensorLeft}>
                    <View style={styles.sensorIcon}>
                        <Ionicons
                            name="hardware-chip-outline"
                            size={22}
                            color="#2563EB"
                        />
                    </View>

                    <View>
                        <Text style={styles.sensorTitle}>
                            Device Sensor
                        </Text>

                        <Text style={styles.sensorSubtitle}>
                            {available === null
                                ? 'Checking sensor...'
                                : available
                                    ? 'Step counter detected'
                                    : 'Sensor unavailable'}
                        </Text>
                    </View>
                </View>

                <View style={[
                    styles.statusBadge,
                    {
                        backgroundColor: tracking
                            ? '#DCFCE7'
                            : available
                                ? '#EFF6FF'
                                : '#FEE2E2',
                    },
                ]}>
                    <View style={[
                        styles.statusDot,
                        {
                            backgroundColor: tracking
                                ? '#16A34A'
                                : available
                                    ? '#2563EB'
                                    : '#DC2626',
                        },
                    ]} />

                    <Text style={[
                        styles.statusText,
                        {
                            color: tracking
                                ? '#15803D'
                                : available
                                    ? '#2563EB'
                                    : '#DC2626',
                        },
                    ]}>
                        {tracking ? 'Tracking' : available ? 'Ready' : 'Offline'}
                    </Text>
                </View>
            </View>

            {/* Tracking Controls */}
            <View style={styles.controlCard}>
                <Text style={styles.controlTitle}>
                    Tracking Controls
                </Text>

                <Text style={styles.controlSubtitle}>
                    Start tracking to receive live step updates from your phone.
                </Text>

                <TouchableOpacity
                    activeOpacity={0.85}
                    disabled={!available || tracking}
                    style={[
                        styles.startButton,
                        (!available || tracking) && styles.disabledButton,
                    ]}
                    onPress={startTracking}
                >
                    <Ionicons
                        name="play"
                        size={19}
                        color="#FFFFFF"
                    />
                    <Text style={styles.buttonText}>
                        Start Tracking
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    activeOpacity={0.85}
                    disabled={!tracking}
                    style={[
                        styles.stopButton,
                        !tracking && styles.disabledStopButton,
                    ]}
                    onPress={stopTracking}
                >
                    <Ionicons
                        name="stop"
                        size={18}
                        color={tracking ? '#DC2626' : '#94A3B8'}
                    />
                    <Text style={[
                        styles.stopButtonText,
                        !tracking && { color: '#94A3B8' },
                    ]}>
                        Stop Tracking
                    </Text>
                </TouchableOpacity>

                {!!error && (
                    <View style={styles.errorBox}>
                        <Ionicons name="alert-circle-outline" size={18} color="#DC2626" />
                        <Text style={styles.errorText}>{error}</Text>
                    </View>
                )}
            </View>

            {/* Info */}
            <View style={styles.infoBox}>
                <Ionicons
                    name="information-circle-outline"
                    size={20}
                    color="#64748B"
                />

                <Text style={styles.infoText}>
                    This is a sensor testing screen. The displayed step count
                    is cumulative since your phone's last reboot, not your
                    actual daily step count yet.
                </Text>
            </View>
</>
        // </ScrollView>
    );
};

export default StepCounterCard;

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#F5F7FC',
    },
    content: {
        padding: 16,
        paddingBottom: 35,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    heading: {
        fontSize: 23,
        fontWeight: '900',
        color: '#172343',
    },
    subHeading: {
        fontSize: 12,
        color: '#8993A8',
        marginTop: 4,
    },
    headerIcon: {
        width: 46,
        height: 46,
        borderRadius: 15,
        backgroundColor: '#EAF2FF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    mainCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 22,
        padding: 19,
        borderWidth: 1,
        borderColor: '#E8EEF8',
        elevation: 3,
        shadowColor: '#172343',
        shadowOpacity: 0.06,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 4 },
    },
    cardTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    todayBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: '#EFF6FF',
        paddingHorizontal: 10,
        paddingVertical: 7,
        borderRadius: 20,
    },
    todayDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#2563EB',
    },
    todayText: {
        fontSize: 9,
        fontWeight: '800',
        color: '#2563EB',
        letterSpacing: 0.5,
    },
    goalSmall: {
        fontSize: 10,
        fontWeight: '800',
        color: '#94A3B8',
    },
    stepsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 27,
    },
    stepsNumber: {
        fontSize: 43,
        fontWeight: '900',
        color: '#172343',
        letterSpacing: -1.5,
    },
    stepsCaption: {
        fontSize: 12,
        color: '#94A3B8',
        marginTop: 2,
    },
    stepsIconCircle: {
        width: 76,
        height: 76,
        borderRadius: 38,
        backgroundColor: '#EFF6FF',
        borderWidth: 5,
        borderColor: '#DBEAFE',
        alignItems: 'center',
        justifyContent: 'center',
    },
    progressHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 27,
        marginBottom: 10,
    },
    progressLabel: {
        fontSize: 12,
        color: '#64748B',
        fontWeight: '700',
    },
    progressPercent: {
        fontSize: 12,
        color: '#2563EB',
        fontWeight: '900',
    },
    progressTrack: {
        height: 10,
        backgroundColor: '#EAF0FA',
        borderRadius: 10,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: '#2563EB',
        borderRadius: 10,
    },
    goalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 9,
    },
    goalText: {
        fontSize: 10,
        color: '#94A3B8',
        fontWeight: '600',
    },
    remainingText: {
        fontSize: 10,
        color: '#2563EB',
        fontWeight: '800',
    },
    divider: {
        height: 1,
        backgroundColor: '#EEF2F7',
        marginVertical: 19,
    },
    statsRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    statItem: {
        flex: 1,
        alignItems: 'center',
        gap: 5,
    },
    statIcon: {
        width: 37,
        height: 37,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 3,
    },
    statValue: {
        fontSize: 15,
        fontWeight: '900',
        color: '#172343',
    },
    statLabel: {
        fontSize: 10,
        color: '#94A3B8',
    },
    verticalDivider: {
        height: 65,
        width: 1,
        backgroundColor: '#EEF2F7',
    },
    sensorCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 17,
        padding: 15,
        marginTop: 15,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E8EEF8',
    },
    sensorLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 11,
    },
    sensorIcon: {
        width: 42,
        height: 42,
        borderRadius: 13,
        backgroundColor: '#EAF2FF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    sensorTitle: {
        fontSize: 13,
        fontWeight: '800',
        color: '#172343',
    },
    sensorSubtitle: {
        fontSize: 10,
        color: '#94A3B8',
        marginTop: 4,
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        paddingHorizontal: 9,
        paddingVertical: 7,
        borderRadius: 20,
    },
    statusDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
    },
    statusText: {
        fontSize: 10,
        fontWeight: '800',
    },
    controlCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 19,
        padding: 17,
        marginTop: 15,
        borderWidth: 1,
        borderColor: '#E8EEF8',
    },
    controlTitle: {
        fontSize: 15,
        fontWeight: '900',
        color: '#172343',
    },
    controlSubtitle: {
        fontSize: 11,
        color: '#94A3B8',
        lineHeight: 17,
        marginTop: 5,
        marginBottom: 16,
    },
    startButton: {
        height: 49,
        borderRadius: 13,
        backgroundColor: '#2563EB',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 9,
    },
    disabledButton: {
        backgroundColor: '#94A3B8',
    },
    buttonText: {
        fontSize: 13,
        fontWeight: '800',
        color: '#FFFFFF',
    },
    stopButton: {
        height: 46,
        borderRadius: 13,
        backgroundColor: '#FEF2F2',
        borderWidth: 1,
        borderColor: '#FECACA',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 9,
        marginTop: 10,
    },
    disabledStopButton: {
        backgroundColor: '#F8FAFC',
        borderColor: '#E2E8F0',
    },
    stopButtonText: {
        fontSize: 12,
        fontWeight: '800',
        color: '#DC2626',
    },
    errorBox: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 7,
        marginTop: 13,
        padding: 10,
        backgroundColor: '#FEF2F2',
        borderRadius: 10,
    },
    errorText: {
        flex: 1,
        fontSize: 11,
        color: '#DC2626',
    },
    infoBox: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 9,
        marginTop: 15,
        padding: 13,
        backgroundColor: '#EEF2F7',
        borderRadius: 13,
    },
    infoText: {
        flex: 1,
        fontSize: 10,
        color: '#64748B',
        lineHeight: 16,
    },
});
