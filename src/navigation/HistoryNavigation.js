
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HistoryScreen from "../screens/main/HistoryScreen.js"
import HistoryWorkoutScreen from "../screens/main/WorkoutScreenSubScreen/HistoryWorkoutScreen.js"
import DietHistoryScreen from "../screens/main/HistoryScreensubscreen/DietHistoryScreen.js"
const Stack = createNativeStackNavigator();

export default function HistoryNavigation() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen
        name="History"
        component={HistoryScreen}
      />
      {/* HistoryWorkoutScreen */}

       <Stack.Screen
        name="HistoryWorkoutScreen"
        component={HistoryWorkoutScreen}
      />
       {/* DietHistoryScreen */}
          <Stack.Screen
        name="DietHistoryScreen"
        component={DietHistoryScreen}
      />
    </Stack.Navigator>
  );
}
