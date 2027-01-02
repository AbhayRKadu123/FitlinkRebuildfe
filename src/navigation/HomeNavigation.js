
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/main/HomeScreen';
import ExerciseLibraryScreen from '../screens/main/HomeScreenSubscreens/ExerciseLibraryScreen';
import StepHistoryScreen from "../screens/main/HomeScreenSubscreens/StepHistoryScreen"
import ExerciseProgressScreen from '../screens/main/HomeScreenSubscreens/ExerciseProgressScreen';
import NutritionTrackingScreen from '../screens/main/HomeScreenSubscreens/NutritionTrackingScreen';
const Stack = createNativeStackNavigator();

export default function HomeNavigation() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        initialRouteName: 'Home',
      }}
    >
      {/* ExerciseLibraryScreen */}
    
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
       <Stack.Screen
        name="ExerciseLibraryScreen"
        component={ExerciseLibraryScreen}
      /> 
      <Stack.Screen
        name="ExerciseProgressScreen"
        component={ExerciseProgressScreen}
        options={{ headerShown: false }}
      /> 
      {/* HistoryWorkoutScreen */}
    </Stack.Navigator>
  );
}
