
import React, { useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    TextInput,
    StyleSheet,
    StatusBar,
    Modal,
} from 'react-native';

import { Ionicons } from '@react-native-vector-icons/ionicons';
import Toast from 'react-native-toast-message';

const NutritionTrackingScreen = ({ navigation }) => {

    const calorieGoal = 2200;

    const [foodModal, setFoodModal] = useState(false);

    const [foodName, setFoodName] = useState('');
    const [quantity, setQuantity] = useState('');
    const [unit, setUnit] = useState('g');
    const [mealType, setMealType] = useState('Breakfast');

    const [foodLogs, setFoodLogs] = useState([
        {
            id: '1',
            name: 'Boiled Eggs',
            quantity: '2 pieces',
            meal: 'Breakfast',
            calories: 156,
            protein: 12.6,
            carbs: 1.2,
            fats: 10.6,
        },
        {
            id: '2',
            name: 'Oats',
            quantity: '80 g',
            meal: 'Breakfast',
            calories: 311,
            protein: 13.5,
            carbs: 53,
            fats: 5.5,
        },
        {
            id: '3',
            name: 'Chicken Breast',
            quantity: '150 g',
            meal: 'Lunch',
            calories: 248,
            protein: 46,
            carbs: 0,
            fats: 5.4,
        },
        {
            id: '4',
            name: 'Cooked Rice',
            quantity: '200 g',
            meal: 'Lunch',
            calories: 260,
            protein: 4.8,
            carbs: 56,
            fats: 0.6,
        },
    ]);

    const totals = foodLogs.reduce(
        (acc, food) => ({
            calories: acc.calories + food.calories,
            protein: acc.protein + food.protein,
            carbs: acc.carbs + food.carbs,
            fats: acc.fats + food.fats,
        }),
        { calories: 0, protein: 0, carbs: 0, fats: 0 }
    );

    const remaining = calorieGoal - totals.calories;
    const progress = Math.min(totals.calories / calorieGoal, 1);

    const macroGoals = {
        protein: 150,
        carbs: 250,
        fats: 65,
    };

    const mealTypes = ['Breakfast', 'Lunch', 'Dinner', 'Snacks'];
    const units = ['g', 'ml', 'pieces', 'cups'];

    // Temporary dummy nutrition calculation
    const calculateDummyNutrition = (amount) => {
        const weight = Number(amount);

        return {
            calories: Math.round(weight * 1.5),
            protein: Number((weight * 0.08).toFixed(1)),
            carbs: Number((weight * 0.15).toFixed(1)),
            fats: Number((weight * 0.04).toFixed(1)),
        };
    };

    const handleAddFood = () => {
        if (!foodName.trim()) {
            Toast.show({
                type: 'error',
                text1: 'Food Required',
                text2: 'Please enter a food name.',
            });
            return;
        }

        if (!quantity.trim() || !Number.isFinite(Number(quantity)) || Number(quantity) <= 0) {
            Toast.show({
                type: 'error',
                text1: 'Invalid Quantity',
                text2: 'Please enter a valid quantity.',
            });
            return;
        }

        const nutrition = calculateDummyNutrition(quantity);

        const newFood = {
            id: Date.now().toString(),
            name: foodName.trim(),
            quantity: `${quantity} ${unit}`,
            meal: mealType,
            ...nutrition,
        };

        setFoodLogs(prev => [...prev, newFood]);

        setFoodName('');
        setQuantity('');
        setUnit('g');
        setMealType('Breakfast');
        setFoodModal(false);

        Toast.show({
            type: 'success',
            text1: 'Food Added',
            text2: 'Food added to your daily nutrition log.',
        });
    };

    const handleDeleteFood = (id) => {
        setFoodLogs(prev => prev.filter(food => food.id !== id));

        Toast.show({
            type: 'success',
            text1: 'Food Removed',
            text2: 'Food removed from your log.',
        });
    };

    const renderMacro = (label, consumed, goal, color, icon) => {
        const percentage = Math.min(consumed / goal, 1);

        return (
            <View style={styles.macroCard}>
                <View style={styles.macroHeader}>
                    <View style={styles.macroIcon}>
                        <Ionicons name={icon} size={18} color={color} />
                    </View>
                    <Text style={styles.macroLabel}>{label}</Text>
                </View>

                <Text style={styles.macroValue}>
                    {consumed.toFixed(1)}
                    <Text style={styles.macroGoal}> / {goal} g</Text>
                </Text>

                <View style={styles.macroProgressBg}>
                    <View
                        style={[
                            styles.macroProgress,
                            {
                                width: `${percentage * 100}%`,
                                backgroundColor: color,
                            },
                        ]}
                    />
                </View>
            </View>
        );
    };

    const renderFoodItem = (food) => (
        <View key={food.id} style={styles.foodItem}>
            <View style={styles.foodIcon}>
                <Ionicons
                    name="restaurant-outline"
                    size={20}
                    color="#2563EB"
                />
            </View>

            <View style={styles.foodInfo}>
                <Text style={styles.foodName}>{food.name}</Text>
                <Text style={styles.foodQuantity}>
                    {food.quantity} • {food.meal}
                </Text>
                <Text style={styles.foodMacros}>
                    P: {food.protein}g  C: {food.carbs}g  F: {food.fats}g
                </Text>
            </View>

            <View style={styles.foodRight}>
                <Text style={styles.foodCalories}>
                    {food.calories}
                </Text>
                <Text style={styles.foodKcal}>kcal</Text>

                <TouchableOpacity
                    onPress={() => handleDeleteFood(food.id)}
                    style={styles.deleteButton}
                >
                    <Ionicons
                        name="trash-outline"
                        size={16}
                        color="#EF4444"
                    />
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity
                    onPress={() => navigation?.goBack()}
                    style={styles.backButton}
                >
                    <Ionicons name="arrow-back" size={23} color="#172033" />
                </TouchableOpacity>

                <View>
                    <Text style={styles.headerTitle}>Nutrition Tracking</Text>
                    <Text style={styles.headerSubtitle}>Track what you eat</Text>
                </View>

                <View style={{ flex: 1 }} />

                <View style={styles.headerIcon}>
                    <Ionicons name="nutrition-outline" size={23} color="#2563EB" />
                </View>
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 35 }}
            >

                {/* Calorie Summary */}
                <View style={styles.calorieCard}>
                    <View style={styles.calorieTop}>
                        <View>
                            <Text style={styles.cardLightLabel}>
                                Calories Consumed
                            </Text>
                            <Text style={styles.calorieValue}>
                                {totals.calories.toLocaleString()}
                                <Text style={styles.calorieUnit}> kcal</Text>
                            </Text>
                        </View>

                        <View style={styles.flameIcon}>
                            <Ionicons name="flame" size={26} color="#FFFFFF" />
                        </View>
                    </View>

                    <View style={styles.calorieProgressBg}>
                        <View
                            style={[
                                styles.calorieProgress,
                                { width: `${progress * 100}%` },
                            ]}
                        />
                    </View>

                    <View style={styles.calorieFooter}>
                        <Text style={styles.cardLightLabel}>
                            Goal: {calorieGoal.toLocaleString()} kcal
                        </Text>

                        <Text style={styles.remainingValue}>
                            {remaining >= 0
                                ? `${remaining.toLocaleString()} kcal left`
                                : `${Math.abs(remaining).toLocaleString()} kcal over`}
                        </Text>
                    </View>
                </View>

                {/* Macro Summary */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Macronutrients</Text>
                    <Text style={styles.sectionSubtitle}>Daily progress</Text>
                </View>

                <View style={styles.macroGrid}>
                    {renderMacro(
                        'Protein',
                        totals.protein,
                        macroGoals.protein,
                        '#2563EB',
                        'barbell-outline'
                    )}

                    {renderMacro(
                        'Carbs',
                        totals.carbs,
                        macroGoals.carbs,
                        '#F59E0B',
                        'flash-outline'
                    )}

                    {renderMacro(
                        'Fats',
                        totals.fats,
                        macroGoals.fats,
                        '#16A34A',
                        'water-outline'
                    )}
                </View>

                {/* Food Log Header */}
                <View style={styles.foodSectionHeader}>
                    <View>
                        <Text style={styles.sectionTitle}>Today's Food</Text>
                        <Text style={styles.sectionSubtitle}>
                            {foodLogs.length} food entries logged
                        </Text>
                    </View>

                    <TouchableOpacity
                        style={styles.addButton}
                        onPress={() => setFoodModal(true)}
                    >
                        <Ionicons name="add" size={20} color="#FFFFFF" />
                        <Text style={styles.addButtonText}>Add Food</Text>
                    </TouchableOpacity>
                </View>

                {/* Food Logs */}
                {mealTypes.map(meal => {
                    const foods = foodLogs.filter(food => food.meal === meal);

                    if (foods.length === 0) return null;

                    return (
                        <View key={meal} style={styles.mealSection}>
                            <Text style={styles.mealTitle}>{meal}</Text>
                            <View style={styles.foodCard}>
                                {foods.map(renderFoodItem)}
                            </View>
                        </View>
                    );
                })}

                {foodLogs.length === 0 && (
                    <View style={styles.emptyState}>
                        <Ionicons
                            name="fast-food-outline"
                            size={42}
                            color="#A0AEC0"
                        />
                        <Text style={styles.emptyTitle}>No food logged yet</Text>
                        <Text style={styles.emptySubtitle}>
                            Start tracking your meals by adding food.
                        </Text>
                    </View>
                )}

            </ScrollView>

            {/* Add Food Modal */}
            <Modal
                visible={foodModal}
                transparent
                animationType="slide"
                onRequestClose={() => setFoodModal(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContainer}>

                        <View style={styles.modalHeader}>
                            <View>
                                <Text style={styles.modalTitle}>Add Food</Text>
                                <Text style={styles.modalSubtitle}>
                                    Add a meal to your daily log
                                </Text>
                            </View>

                            <TouchableOpacity
                                onPress={() => setFoodModal(false)}
                                style={styles.closeButton}
                            >
                                <Ionicons name="close" size={23} color="#172033" />
                            </TouchableOpacity>
                        </View>

                        <Text style={styles.inputLabel}>Food Name</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="e.g. Chicken, Rice, Eggs"
                            placeholderTextColor="#9CA3AF"
                            value={foodName}
                            onChangeText={setFoodName}
                        />

                        <Text style={styles.inputLabel}>Quantity</Text>

                        <View style={styles.quantityRow}>
                            <TextInput
                                style={[styles.input, styles.quantityInput]}
                                placeholder="Enter quantity"
                                placeholderTextColor="#9CA3AF"
                                keyboardType="decimal-pad"
                                value={quantity}
                                onChangeText={setQuantity}
                            />

                            <View style={styles.unitContainer}>
                                {units.map(item => (
                                    <TouchableOpacity
                                        key={item}
                                        onPress={() => setUnit(item)}
                                        style={[
                                            styles.unitButton,
                                            unit === item && styles.selectedUnit,
                                        ]}
                                    >
                                        <Text
                                            style={[
                                                styles.unitText,
                                                unit === item && styles.selectedUnitText,
                                            ]}
                                        >
                                            {item}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>

                        <Text style={styles.inputLabel}>Meal Type</Text>

                        <View style={styles.mealOptions}>
                            {mealTypes.map(meal => (
                                <TouchableOpacity
                                    key={meal}
                                    onPress={() => setMealType(meal)}
                                    style={[
                                        styles.mealOption,
                                        mealType === meal && styles.selectedMeal,
                                    ]}
                                >
                                    <Text
                                        style={[
                                            styles.mealOptionText,
                                            mealType === meal && styles.selectedMealText,
                                        ]}
                                    >
                                        {meal}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        <View style={styles.dummyNotice}>
                            <Ionicons
                                name="information-circle-outline"
                                size={19}
                                color="#2563EB"
                            />
                            <Text style={styles.dummyNoticeText}>
                                Dummy nutrition values will be generated for now.
                                AI integration will be added later.
                            </Text>
                        </View>

                        <TouchableOpacity
                            style={styles.saveButton}
                            onPress={handleAddFood}
                        >
                            <Ionicons name="add-circle-outline" size={20} color="#FFFFFF" />
                            <Text style={styles.saveButtonText}>Add to Food Log</Text>
                        </TouchableOpacity>

                    </View>
                </View>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F6F8FC',
    },

    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 18,
        paddingVertical: 15,
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 1,
        borderBottomColor: '#EDF0F5',
        gap: 12,
    },

    backButton: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: '#F2F5FA',
        alignItems: 'center',
        justifyContent: 'center',
    },

    headerTitle: {
        fontSize: 17,
        fontWeight: '800',
        color: '#172033',
    },

    headerSubtitle: {
        fontSize: 12,
        color: '#8A94A6',
        marginTop: 3,
    },

    headerIcon: {
        width: 42,
        height: 42,
        borderRadius: 13,
        backgroundColor: '#EFF6FF',
        alignItems: 'center',
        justifyContent: 'center',
    },

    calorieCard: {
        margin: 16,
        padding: 20,
        borderRadius: 20,
        backgroundColor: '#2563EB',
    },

    calorieTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 22,
    },

    cardLightLabel: {
        color: '#DCE8FF',
        fontSize: 12,
        fontWeight: '500',
    },

    calorieValue: {
        fontSize: 34,
        fontWeight: '800',
        color: '#FFFFFF',
        marginTop: 7,
    },

    calorieUnit: {
        fontSize: 14,
        fontWeight: '500',
    },

    flameIcon: {
        width: 48,
        height: 48,
        borderRadius: 15,
        backgroundColor: 'rgba(255,255,255,0.18)',
        justifyContent: 'center',
        alignItems: 'center',
    },

    calorieProgressBg: {
        height: 9,
        borderRadius: 10,
        backgroundColor: 'rgba(255,255,255,0.25)',
        overflow: 'hidden',
    },

    calorieProgress: {
        height: '100%',
        borderRadius: 10,
        backgroundColor: '#FFFFFF',
    },

    calorieFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 13,
    },

    remainingValue: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '700',
    },

    sectionHeader: {
        marginHorizontal: 18,
        marginBottom: 12,
    },

    sectionTitle: {
        fontSize: 17,
        fontWeight: '800',
        color: '#172033',
    },

    sectionSubtitle: {
        fontSize: 12,
        color: '#8A94A6',
        marginTop: 4,
    },

    macroGrid: {
        marginHorizontal: 16,
        flexDirection: 'row',
        gap: 9,
        marginBottom: 25,
    },

    macroCard: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        borderRadius: 15,
        padding: 11,
        borderWidth: 1,
        borderColor: '#EDF0F5',
    },

    macroHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },

    macroIcon: {
        width: 27,
        height: 27,
        borderRadius: 9,
        backgroundColor: '#F3F6FB',
        justifyContent: 'center',
        alignItems: 'center',
    },

    macroLabel: {
        fontSize: 11,
        fontWeight: '700',
        color: '#596579',
    },

    macroValue: {
        fontSize: 17,
        fontWeight: '800',
        color: '#172033',
        marginTop: 13,
    },

    macroGoal: {
        fontSize: 10,
        fontWeight: '500',
        color: '#929BAD',
    },

    macroProgressBg: {
        height: 5,
        backgroundColor: '#EDF0F5',
        borderRadius: 10,
        marginTop: 12,
        overflow: 'hidden',
    },

    macroProgress: {
        height: '100%',
        borderRadius: 10,
    },

    foodSectionHeader: {
        marginHorizontal: 18,
        marginBottom: 15,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },

    addButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#2563EB',
        paddingHorizontal: 13,
        paddingVertical: 10,
        borderRadius: 11,
        gap: 5,
    },

    addButtonText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '700',
    },

    mealSection: {
        marginHorizontal: 16,
        marginBottom: 17,
    },

    mealTitle: {
        fontSize: 14,
        fontWeight: '800',
        color: '#344054',
        marginBottom: 9,
        marginLeft: 3,
    },

    foodCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        paddingHorizontal: 13,
        borderWidth: 1,
        borderColor: '#EDF0F5',
    },

    foodItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: '#F0F2F6',
        gap: 10,
    },

    foodIcon: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: '#EFF6FF',
        justifyContent: 'center',
        alignItems: 'center',
    },

    foodInfo: {
        flex: 1,
    },

    foodName: {
        fontSize: 13,
        fontWeight: '700',
        color: '#172033',
    },

    foodQuantity: {
        fontSize: 11,
        color: '#8A94A6',
        marginTop: 4,
    },

    foodMacros: {
        fontSize: 10,
        color: '#64748B',
        marginTop: 5,
    },

    foodRight: {
        alignItems: 'flex-end',
    },

    foodCalories: {
        fontSize: 15,
        fontWeight: '800',
        color: '#172033',
    },

    foodKcal: {
        fontSize: 10,
        color: '#8A94A6',
    },

    deleteButton: {
        marginTop: 7,
        padding: 4,
    },

    emptyState: {
        alignItems: 'center',
        padding: 35,
        backgroundColor: '#FFFFFF',
        marginHorizontal: 16,
        borderRadius: 16,
    },

    emptyTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: '#172033',
        marginTop: 12,
    },

    emptySubtitle: {
        fontSize: 12,
        color: '#8A94A6',
        marginTop: 5,
        textAlign: 'center',
    },

    modalOverlay: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(15,23,42,0.45)',
    },

    modalContainer: {
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 25,
        borderTopRightRadius: 25,
        padding: 21,
        paddingBottom: 30,
    },

    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 22,
    },

    modalTitle: {
        fontSize: 21,
        fontWeight: '800',
        color: '#172033',
    },

    modalSubtitle: {
        fontSize: 12,
        color: '#8A94A6',
        marginTop: 4,
    },

    closeButton: {
        width: 36,
        height: 36,
        borderRadius: 11,
        backgroundColor: '#F2F5FA',
        justifyContent: 'center',
        alignItems: 'center',
    },

    inputLabel: {
        fontSize: 13,
        fontWeight: '700',
        color: '#344054',
        marginBottom: 8,
        marginTop: 13,
    },

    input: {
        height: 48,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 12,
        paddingHorizontal: 13,
        color: '#172033',
        fontSize: 13,
        backgroundColor: '#FFFFFF',
    },

    quantityRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 9,
    },

    quantityInput: {
        flex: 1,
    },

    unitContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 5,
        flex: 1,
    },

    unitButton: {
        paddingHorizontal: 9,
        paddingVertical: 9,
        borderRadius: 8,
        backgroundColor: '#F2F5FA',
    },

    selectedUnit: {
        backgroundColor: '#2563EB',
    },

    unitText: {
        fontSize: 11,
        color: '#596579',
        fontWeight: '600',
    },

    selectedUnitText: {
        color: '#FFFFFF',
    },

    mealOptions: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },

    mealOption: {
        paddingHorizontal: 13,
        paddingVertical: 10,
        borderRadius: 10,
        backgroundColor: '#F2F5FA',
    },

    selectedMeal: {
        backgroundColor: '#2563EB',
    },

    mealOptionText: {
        fontSize: 11,
        fontWeight: '600',
        color: '#596579',
    },

    selectedMealText: {
        color: '#FFFFFF',
    },

    dummyNotice: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#EFF6FF',
        padding: 12,
        borderRadius: 11,
        marginTop: 20,
        gap: 8,
    },

    dummyNoticeText: {
        flex: 1,
        fontSize: 11,
        color: '#315B9D',
        lineHeight: 17,
    },

    saveButton: {
        backgroundColor: '#2563EB',
        height: 50,
        borderRadius: 13,
        marginTop: 18,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },

    saveButtonText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '700',
    },
});

export default NutritionTrackingScreen;
