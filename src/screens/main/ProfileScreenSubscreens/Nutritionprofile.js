
import React, { useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
    StatusBar,
    Alert,
} from 'react-native';

// import Ionicons from 'react-native-vector-icons/Ionicons';
import { Ionicons } from '@react-native-vector-icons/ionicons';

const Nutritionprofile = ({ navigation }) => {

    const [nutrition, setNutrition] = useState({
        calories: 2200,
        protein: 150,
        carbs: 250,
        fats: 65,
        weight: 68,
        goal: 'Build Muscle',
        dietType: 'Vegetarian',
    });

    // Dummy daily intake
    const consumed = {
        calories: 1450,
        protein: 105,
        carbs: 160,
        fats: 42,
    };

    const getProgress = (current, target) => {
        return Math.min(current / target, 1);
    };

    const NutritionBar = ({
        title,
        current,
        target,
        unit,
        color,
        icon,
    }) => {
        const progress = getProgress(current, target);

        return (
            <View style={styles.nutritionItem}>
                <View style={styles.nutritionTopRow}>
                    <View style={styles.nutritionTitleContainer}>
                        <View style={styles.nutritionIcon}>
                            <Ionicons
                                name={icon}
                                size={18}
                                color={color}
                            />
                        </View>

                        <View>
                            <Text style={styles.nutritionTitle}>
                                {title}
                            </Text>

                            <Text style={styles.nutritionSubtitle}>
                                {current} / {target} {unit}
                            </Text>
                        </View>
                    </View>

                    <Text style={styles.nutritionPercentage}>
                        {Math.round(progress * 100)}%
                    </Text>
                </View>

                <View style={styles.progressBackground}>
                    <View
                        style={[
                            styles.progressFill,
                            {
                                width: `${progress * 100}%`,
                                backgroundColor: color,
                            },
                        ]}
                    />
                </View>
            </View>
        );
    };

    const handleEditGoals = () => {
        Alert.alert(
            'Edit Nutrition Goals',
            'Nutrition goal editing will be connected to your profile settings.'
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

                <Text style={styles.headerTitle}>
                    Nutrition Profile
                </Text>

                <TouchableOpacity
                    style={styles.headerAction}
                    onPress={handleEditGoals}
                >
                    <Ionicons
                        name="create-outline"
                        size={22}
                        color="#2563EB"
                    />
                </TouchableOpacity>
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >

                {/* Calorie Card */}
                <View style={styles.calorieCard}>
                    <View style={styles.calorieCardTop}>
                        <View>
                            <Text style={styles.cardLabel}>
                                DAILY CALORIE GOAL
                            </Text>

                            <Text style={styles.calorieValue}>
                                {nutrition.calories.toLocaleString()}
                            </Text>

                            <Text style={styles.calorieUnit}>
                                kcal per day
                            </Text>
                        </View>

                        <View style={styles.calorieIconContainer}>
                            <Ionicons
                                name="flame"
                                size={30}
                                color="#FFFFFF"
                            />
                        </View>
                    </View>

                    <View style={styles.calorieProgressBackground}>
                        <View
                            style={[
                                styles.calorieProgressFill,
                                {
                                    width: `${getProgress(
                                        consumed.calories,
                                        nutrition.calories
                                    ) * 100}%`,
                                },
                            ]}
                        />
                    </View>

                    <View style={styles.calorieBottomRow}>
                        <Text style={styles.calorieBottomText}>
                            {consumed.calories} kcal consumed
                        </Text>

                        <Text style={styles.calorieBottomText}>
                            {nutrition.calories - consumed.calories} kcal left
                        </Text>
                    </View>
                </View>

                {/* Macro Section */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>
                        Macronutrients
                    </Text>

                    <Text style={styles.sectionSubtitle}>
                        Daily targets
                    </Text>
                </View>

                <View style={styles.card}>
                    <NutritionBar
                        title="Protein"
                        current={consumed.protein}
                        target={nutrition.protein}
                        unit="g"
                        color="#2563EB"
                        icon="barbell-outline"
                    />

                    <View style={styles.itemDivider} />

                    <NutritionBar
                        title="Carbohydrates"
                        current={consumed.carbs}
                        target={nutrition.carbs}
                        unit="g"
                        color="#F59E0B"
                        icon="flash-outline"
                    />

                    <View style={styles.itemDivider} />

                    <NutritionBar
                        title="Fats"
                        current={consumed.fats}
                        target={nutrition.fats}
                        unit="g"
                        color="#10B981"
                        icon="water-outline"
                    />
                </View>

                {/* Body Profile */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>
                        Body Profile
                    </Text>
                </View>

                <View style={styles.card}>
                    <View style={styles.profileRow}>
                        <View style={styles.profileIcon}>
                            <Ionicons
                                name="scale-outline"
                                size={21}
                                color="#2563EB"
                            />
                        </View>

                        <View style={styles.profileInfo}>
                            <Text style={styles.profileLabel}>
                                Body Weight
                            </Text>

                            <Text style={styles.profileValue}>
                                {nutrition.weight} kg
                            </Text>
                        </View>
                    </View>

                    <View style={styles.itemDivider} />

                    <View style={styles.profileRow}>
                        <View style={styles.profileIcon}>
                            <Ionicons
                                name="fitness-outline"
                                size={21}
                                color="#2563EB"
                            />
                        </View>

                        <View style={styles.profileInfo}>
                            <Text style={styles.profileLabel}>
                                Fitness Goal
                            </Text>

                            <Text style={styles.profileValue}>
                                {nutrition.goal}
                            </Text>
                        </View>
                    </View>

                    <View style={styles.itemDivider} />

                    <View style={styles.profileRow}>
                        <View style={styles.profileIcon}>
                            <Ionicons
                                name="leaf-outline"
                                size={21}
                                color="#2563EB"
                            />
                        </View>

                        <View style={styles.profileInfo}>
                            <Text style={styles.profileLabel}>
                                Diet Preference
                            </Text>

                            <Text style={styles.profileValue}>
                                {nutrition.dietType}
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Edit Button */}
                <TouchableOpacity
                    style={styles.editButton}
                    onPress={handleEditGoals}
                    activeOpacity={0.85}
                >
                    <Ionicons
                        name="settings-outline"
                        size={20}
                        color="#FFFFFF"
                    />

                    <Text style={styles.editButtonText}>
                        Edit Nutrition Goals
                    </Text>
                </TouchableOpacity>

                <Text style={styles.footerText}>
                    Your nutrition goals help you stay consistent
                    with your fitness journey.
                </Text>

            </ScrollView>
        </View>
    );
};

export default Nutritionprofile;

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

    calorieCard: {
        backgroundColor: '#2563EB',
        borderRadius: 24,
        padding: 22,
        marginBottom: 28,
    },

    calorieCardTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    cardLabel: {
        fontSize: 11,
        fontWeight: '700',
        letterSpacing: 1,
        color: '#DCE8FF',
    },

    calorieValue: {
        fontSize: 36,
        fontWeight: '800',
        color: '#FFFFFF',
        marginTop: 8,
    },

    calorieUnit: {
        fontSize: 13,
        color: '#DCE8FF',
        marginTop: 2,
    },

    calorieIconContainer: {
        width: 58,
        height: 58,
        borderRadius: 18,
        backgroundColor: 'rgba(255,255,255,0.18)',
        alignItems: 'center',
        justifyContent: 'center',
    },

    calorieProgressBackground: {
        height: 8,
        backgroundColor: 'rgba(255,255,255,0.25)',
        borderRadius: 10,
        marginTop: 25,
        overflow: 'hidden',
    },

    calorieProgressFill: {
        height: 8,
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
    },

    calorieBottomRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 12,
    },

    calorieBottomText: {
        fontSize: 12,
        fontWeight: '600',
        color: '#FFFFFF',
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

    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 18,
        marginBottom: 28,
        borderWidth: 1,
        borderColor: '#EEF2F7',
    },

    nutritionItem: {
        paddingVertical: 5,
    },

    nutritionTopRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 13,
    },

    nutritionTitleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    nutritionIcon: {
        width: 42,
        height: 42,
        borderRadius: 13,
        backgroundColor: '#F1F5F9',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },

    nutritionTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: '#172343',
    },

    nutritionSubtitle: {
        fontSize: 12,
        color: '#64748B',
        marginTop: 4,
    },

    nutritionPercentage: {
        fontSize: 13,
        fontWeight: '700',
        color: '#475569',
    },

    progressBackground: {
        height: 7,
        backgroundColor: '#E9EEF5',
        borderRadius: 10,
        overflow: 'hidden',
    },

    progressFill: {
        height: 7,
        borderRadius: 10,
    },

    itemDivider: {
        height: 1,
        backgroundColor: '#EEF2F7',
        marginVertical: 17,
    },

    profileRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    profileIcon: {
        width: 44,
        height: 44,
        borderRadius: 14,
        backgroundColor: '#EAF2FF',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 13,
    },

    profileInfo: {
        flex: 1,
    },

    profileLabel: {
        fontSize: 12,
        color: '#64748B',
    },

    profileValue: {
        fontSize: 15,
        fontWeight: '700',
        color: '#172343',
        marginTop: 4,
    },

    editButton: {
        height: 54,
        backgroundColor: '#2563EB',
        borderRadius: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
    },

    editButtonText: {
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
