
import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    Pressable,
    TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';

const NutritionSummaryCard = ({ userdetail,nutritiondetail, navigation }) => {

    // Dummy data for now
    const calorieGoal = userdetail?.nutritionProfile?.calories || 2200;
    const caloriesConsumed = nutritiondetail || 0;

    const remaining = calorieGoal - caloriesConsumed;
    const progress = Math.min(caloriesConsumed / calorieGoal, 1);

    const isOverGoal = caloriesConsumed > calorieGoal;

    const status = isOverGoal
        ? 'Over your calorie goal'
        : progress >= 0.8
            ? 'Almost at your daily goal'
            : 'You are on track!';

    const statusColor = isOverGoal ? '#EF4444' : '#16A34A';

    return (
        // <TouchableOpacity onPress={()=>{navigation.navigate('NutritionTracking');}}>

        <View style={styles.Card}>
            <Pressable onPress={() => {
                // Navigate to detailed nutrition screen
                // navigation.navigate('NutritionTracking');
                navigation.navigate('NutritionTracking')
                console.log('Navigate to detailed nutrition screen');
            }}>
                {/* Header */}
                <View style={styles.header}>
                    <View>
                        <Text style={styles.title}>Today's Nutrition</Text>
                        <Text style={styles.subtitle}>
                            Your daily calorie overview
                        </Text>
                    </View>

                    <View style={styles.iconBox}>
                        <Ionicons
                            name="flame-outline"
                            size={23}
                            color="#2563EB"
                        />
                    </View>
                </View>

                {/* Calorie Information */}
                <View style={styles.calorieRow}>
                    <View>
                        <Text style={styles.consumedLabel}>
                            Calories consumed
                        </Text>

                        <Text style={styles.consumedValue}>
                            {caloriesConsumed.toLocaleString()}
                            <Text style={styles.kcal}> kcal</Text>
                        </Text>
                    </View>

                    <View style={styles.goalContainer}>
                        <Text style={styles.goalLabel}>Daily Goal</Text>
                        <Text style={styles.goalValue}>
                            {calorieGoal.toLocaleString()} kcal
                        </Text>
                    </View>
                </View>

                {/* Progress Bar */}
                <View style={styles.progressBackground}>
                    <View
                        style={[
                            styles.progressFill,
                            {
                                width: `${progress * 100}%`,
                                backgroundColor: isOverGoal
                                    ? '#EF4444'
                                    : '#2563EB',
                            },
                        ]}
                    />
                </View>

                {/* Remaining Calories */}
                <View style={styles.footer}>
                    <View style={styles.statusContainer}>
                        <Ionicons
                            name={isOverGoal ? 'alert-circle' : 'checkmark-circle'}
                            size={17}
                            color={statusColor}
                        />
                        <Text style={[styles.statusText, { color: statusColor }]}>
                            {status}
                        </Text>
                    </View>

                    <Text style={styles.remainingText}>
                        {isOverGoal
                            ? `${Math.abs(remaining)} kcal over`
                            : `${remaining.toLocaleString()} kcal left`}
                    </Text>
                </View>
            </Pressable>

        </View>
        // </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    Card: {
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

        // margin:'auto'
    },

    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 22,
    },

    title: {
        fontSize: 17,
        fontWeight: '700',
        color: '#172033',
    },

    subtitle: {
        fontSize: 12,
        color: '#8993A4',
        marginTop: 4,
    },

    iconBox: {
        width: 42,
        height: 42,
        borderRadius: 13,
        backgroundColor: '#EFF6FF',
        alignItems: 'center',
        justifyContent: 'center',
    },

    calorieRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },

    consumedLabel: {
        fontSize: 12,
        color: '#8993A4',
        marginBottom: 5,
    },

    consumedValue: {
        fontSize: 27,
        fontWeight: '800',
        color: '#172033',
    },

    kcal: {
        fontSize: 13,
        fontWeight: '500',
        color: '#8993A4',
    },

    goalContainer: {
        alignItems: 'flex-end',
    },

    goalLabel: {
        fontSize: 12,
        color: '#8993A4',
        marginBottom: 5,
    },

    goalValue: {
        fontSize: 14,
        fontWeight: '700',
        color: '#172033',
    },

    progressBackground: {
        height: 9,
        backgroundColor: '#EAF0F8',
        borderRadius: 10,
        overflow: 'hidden',
    },

    progressFill: {
        height: '100%',
        borderRadius: 10,
    },

    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 15,
        flexWrap: 'wrap',
        gap: 8,
    },

    statusContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },

    statusText: {
        fontSize: 12,
        fontWeight: '600',
    },

    remainingText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#172033',
    },
});

export default NutritionSummaryCard;
