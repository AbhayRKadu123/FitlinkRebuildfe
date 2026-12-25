import React, { useState, useEffect } from 'react';

import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
    StatusBar,
    Alert,
    Modal,
    TextInput,
    ActivityIndicator,
} from 'react-native';
import API from "../../../api/api";
import Toast from 'react-native-toast-message';
// import Ionicons from 'react-native-vector-icons/Ionicons';
import { Ionicons } from '@react-native-vector-icons/ionicons';

const Nutritionprofile = ({ navigation }) => {
    const [nutrition, setNutrition] = useState({
        calories: 2200,
        protein: 150,
        carbs: 250,
        fats: 65,
        weight: 0,
        goal: 'Build Muscle',
        dietType: 'Vegetarian',
    });

    const [draft, setDraft] = useState({});
    const [modalVisible, setModalVisible] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
   const [consumed, setConsumed] = useState({
    calories: 0,
    protein: 0,
    carbs: 0,
    fats: 0,
    fiber: 0,
    sugar: 0,
});

    // Dummy daily intake
    // const consumed = {
    //     calories: 1450,
    //     protein: 109,
    //     carbs: 160,
    //     fats: 42,
    // };
    useEffect(() => {
        fetchNutritionProfile();
    }, []);

    const fetchNutritionProfile = async () => {
        try {
            setLoading(true);

            const response = await API.get('/nutrition/profile');
            const Response = await API.get('/nutrition/foods/log/today');
            // Alert.alert(Response.data.dailyLog?.dailyTotals)
            if(Response.data.success && Response.data.dailyLog?.dailyTotals){
            setConsumed((prev)=>{return{...prev,...Response.data.dailyLog?.dailyTotals}})

            }

            if (response.data.success) {
                setNutrition(response.data.nutritionProfile);
            }

        } catch (error) {
            console.log(
                'Nutrition Fetch Error:',
                error.response?.data || error.message
            );

            Toast.show({
                type: 'error',
                text1: 'Error',
                text2: 'Unable to load your nutrition profile.',
            });
        } finally {
            setLoading(false);
        }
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
        setDraft({
            calories: String(nutrition.calories),
            protein: String(nutrition.protein),
            carbs: String(nutrition.carbs),
            fats: String(nutrition.fats),
            weight: String(nutrition.weight || ''),
            goal: nutrition.goal,
            dietType: nutrition.dietType,
        });

        setModalVisible(true);
    };
    const handleSaveGoals = async () => {
        const numericFields = [
            'calories',
            'protein',
            'carbs',
            'fats',
            'weight',
        ];

        for (const field of numericFields) {
            const value = draft[field];

            if (value === '' || !Number.isFinite(Number(value))) {
                Toast.show({
                    type: 'error',
                    text1: 'Invalid Input',
                    text2: `Please enter a valid ${field}.`,
                });
                return;
            }
        }

        if (Number(draft.calories) < 500 || Number(draft.calories) > 10000) {
            Toast.show({
                type: 'error',
                text1: 'Invalid Calories',
                text2: 'Calories must be between 500 and 10000.',
            });
            return;
        }

        if (Number(draft.weight) < 0 || Number(draft.weight) > 500) {
            Toast.show({
                type: 'error',
                text1: 'Invalid Weight',
                text2: 'Please enter a valid body weight.',
            });
            return;
        }

        try {
            setSaving(true);

            const payload = {
                calories: Number(draft.calories),
                protein: Number(draft.protein),
                carbs: Number(draft.carbs),
                fats: Number(draft.fats),
                weight: Number(draft.weight),
                goal: draft.goal,
                dietType: draft.dietType,
            };

            const response = await API.put(
                '/nutrition/profile',
                payload
            );

            if (response.data.success) {
                setNutrition(response.data.nutritionProfile);
                setModalVisible(false);

                Toast.show({
                    type: 'success',
                    text1: 'Success',
                    text2: 'Your nutrition profile has been updated.',
                });
            }

        } catch (error) {
            console.log(
                'Nutrition Update Error:',
                error.response?.data || error.message
            );

            Toast.show({
                type: 'error',
                text1: 'Update Failed',
                text2: error.response?.data?.message ||
                    'Unable to update nutrition profile.',
            });
        } finally {
            setSaving(false);
        }
    };
    if (loading) {
        return (
            <View style={[
                styles.container,
                {
                    alignItems: 'center',
                    justifyContent: 'center'
                }
            ]}>
                <ActivityIndicator size="large" color="#2563EB" />
                <Text style={{ color: '#64748B', marginTop: 12 }}>
                    Loading nutrition profile...
                </Text>
            </View>
        );
    }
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

            <Modal
                visible={modalVisible}
                transparent
                animationType="slide"
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContainer}>
                        <View style={styles.modalHeader}>
                            <View>
                                <Text style={styles.modalTitle}>
                                    Edit Nutrition Goals
                                </Text>
                                <Text style={styles.modalSubtitle}>
                                    Customize your daily targets
                                </Text>
                            </View>

                            <TouchableOpacity
                                onPress={() => setModalVisible(false)}
                                style={styles.modalClose}
                            >
                                <Ionicons name="close" size={23} color="#172343" />
                            </TouchableOpacity>
                        </View>

                        <ScrollView showsVerticalScrollIndicator={false}>
                            {[
                                { key: 'calories', label: 'Daily Calories', unit: 'kcal' },
                                { key: 'protein', label: 'Protein', unit: 'g' },
                                { key: 'carbs', label: 'Carbohydrates', unit: 'g' },
                                { key: 'fats', label: 'Fats', unit: 'g' },
                                { key: 'weight', label: 'Body Weight', unit: 'kg' },
                            ].map(item => (
                                <View key={item.key} style={styles.inputGroup}>
                                    <Text style={styles.inputLabel}>
                                        {item.label}
                                    </Text>

                                    <View style={styles.inputWrapper}>
                                        <TextInput
                                            style={styles.modalInput}
                                            value={draft[item.key] || ''}
                                            onChangeText={value =>
                                                setDraft(prev => ({
                                                    ...prev,
                                                    [item.key]: value.replace(/[^0-9.]/g, '')
                                                }))
                                            }
                                            keyboardType="decimal-pad"
                                            placeholder={`Enter ${item.label}`}
                                            placeholderTextColor="#94A3B8"
                                        />

                                        <Text style={styles.inputUnit}>
                                            {item.unit}
                                        </Text>
                                    </View>
                                </View>
                            ))}

                            <Text style={styles.inputLabel}>
                                Fitness Goal
                            </Text>

                            <View style={styles.optionContainer}>
                                {[
                                    'Build Muscle',
                                    'Lose Fat',
                                    'Maintain Weight',
                                    'General Fitness',
                                ].map(item => (
                                    <TouchableOpacity
                                        key={item}
                                        style={[
                                            styles.optionButton,
                                            draft.goal === item && styles.selectedOption,
                                        ]}
                                        onPress={() =>
                                            setDraft(prev => ({ ...prev, goal: item }))
                                        }
                                    >
                                        <Text
                                            style={[
                                                styles.optionText,
                                                draft.goal === item && styles.selectedOptionText,
                                            ]}
                                        >
                                            {item}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>

                            <Text style={[styles.inputLabel, { marginTop: 18 }]}>
                                Diet Preference
                            </Text>

                            <View style={styles.optionContainer}>
                                {[
                                    'Vegetarian',
                                    'Non-Vegetarian',
                                    'Eggetarian',
                                    'Vegan',
                                ].map(item => (
                                    <TouchableOpacity
                                        key={item}
                                        style={[
                                            styles.optionButton,
                                            draft.dietType === item && styles.selectedOption,
                                        ]}
                                        onPress={() =>
                                            setDraft(prev => ({
                                                ...prev,
                                                dietType: item,
                                            }))
                                        }
                                    >
                                        <Text
                                            style={[
                                                styles.optionText,
                                                draft.dietType === item && styles.selectedOptionText,
                                            ]}
                                        >
                                            {item}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </ScrollView>

                        <TouchableOpacity
                            style={styles.saveButton}
                            onPress={handleSaveGoals}
                            disabled={saving}
                        >
                            {saving ? (
                                <ActivityIndicator color="#FFFFFF" />
                            ) : (
                                <Text style={styles.saveButtonText}>
                                    Save Nutrition Goals
                                </Text>
                            )}
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>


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
                                        consumed?.calories||0,
                                        nutrition?.calories||0
                                    ) * 100}%`,
                                },
                            ]}
                        />
                    </View>

                    <View style={styles.calorieBottomRow}>
                        <Text style={styles.calorieBottomText}>
                            {consumed?.calories||0} kcal consumed
                        </Text>

                        <Text style={styles.calorieBottomText}>
                            {nutrition?.calories - consumed?.calories||0} kcal left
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
                        current={consumed?.protein||0}
                        target={nutrition?.protein||0}
                        unit="g"
                        color="#2563EB"
                        icon="barbell-outline"
                    />

                    <View style={styles.itemDivider} />

                    <NutritionBar
                        title="Carbohydrates"
                        current={consumed?.carbs}
                        target={nutrition?.carbs}
                        unit="g"
                        color="#F59E0B"
                        icon="flash-outline"
                    />

                    <View style={styles.itemDivider} />

                    <NutritionBar
                        title="Fats"
                        current={consumed?.fats}
                        target={nutrition?.fats}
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
                                {nutrition.weight > 0
                                    ? `${nutrition.weight} kg`
                                    : 'Not set'}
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

    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(15, 23, 42, 0.55)',
        justifyContent: 'flex-end',
    },

    modalContainer: {
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 28,
        borderTopRightRadius: 28,
        padding: 22,
        paddingBottom: 50,
        maxHeight: '90%',
    },

    modalHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 24,
    },

    modalTitle: {
        fontSize: 21,
        fontWeight: '800',
        color: '#172343',
    },

    modalSubtitle: {
        fontSize: 13,
        color: '#64748B',
        marginTop: 5,
    },

    modalClose: {
        width: 38,
        height: 38,
        borderRadius: 12,
        backgroundColor: '#F1F5F9',
        alignItems: 'center',
        justifyContent: 'center',
    },

    inputGroup: {
        marginBottom: 17,
    },

    inputLabel: {
        fontSize: 13,
        fontWeight: '700',
        color: '#334155',
        marginBottom: 9,
    },

    inputWrapper: {
        height: 50,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 13,
        paddingHorizontal: 14,
        backgroundColor: '#F8FAFC',
    },

    modalInput: {
        flex: 1,
        fontSize: 15,
        color: '#172343',
    },

    inputUnit: {
        fontSize: 13,
        fontWeight: '600',
        color: '#64748B',
    },

    optionContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 9,
    },

    optionButton: {
        paddingHorizontal: 14,
        paddingVertical: 11,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        backgroundColor: '#F8FAFC',
    },

    selectedOption: {
        backgroundColor: '#EAF2FF',
        borderColor: '#2563EB',
    },

    optionText: {
        fontSize: 12,
        fontWeight: '600',
        color: '#475569',
    },

    selectedOptionText: {
        color: '#2563EB',
    },

    saveButton: {
        height: 53,
        borderRadius: 15,
        backgroundColor: '#2563EB',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 22,
    },

    saveButtonText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '700',
    },

});
