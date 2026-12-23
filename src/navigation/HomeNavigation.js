
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/main/HomeScreen';
import StepHistoryScreen from "../screens/main/HomeScreenSubscreens/StepHistoryScreen"
import NutritionTrackingScreen from '../screens/main/HomeScreenSubscreens/NutritionTrackingScreen';
const Stack = createNativeStackNavigator();

export default function HomeNavigation() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
      />
       <Stack.Screen
        name="StepHistory"
        component={StepHistoryScreen}
      />
      <Stack.Screen
        name="NutritionTracking"
        component={NutritionTrackingScreen}
      />
      {/* HistoryWorkoutScreen */}
    </Stack.Navigator>
  );
}
