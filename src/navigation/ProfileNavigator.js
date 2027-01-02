
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import PrivacyPolicyScreen from '../screens/main/ProfileScreenSubscreens/PrivacyPolicyScreen.js'; 
import ProfileScreen from "../screens/main/ProfileScreen.js"
import HistoryWorkoutScreen from "../screens/main/WorkoutScreenSubScreen/HistoryWorkoutScreen.js"
import AboutFitlink from '../screens/main/ProfileScreenSubscreens/AboutFitlink.js';
import HelpAndSupport from "../screens/main/ProfileScreenSubscreens/HelpAndSupport.js"
import setting from "../screens/main/ProfileScreenSubscreens/setting.js"
import NotificationPage from "../screens/main/ProfileScreenSubscreens/NotificationPage.js"
import Nutritionprofile from "../screens/main/ProfileScreenSubscreens/Nutritionprofile.js"
import MyGoalScreen from "../screens/main/ProfileScreenSubscreens/MyGoalScreen.js"
import TermsAndConditionsScreen from "../screens/main/ProfileScreenSubscreens/TermsAndConditionsScreen.js"
import AllPostsScreen from "../screens/main/ProfileScreenSubscreens/AllPostsScreen.js"
const Stack = createNativeStackNavigator();

export default function ProfileNavigation() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
      />
      {/* MyGoalScreen */}
      <Stack.Screen
        name="MyGoalScreen"
        component={MyGoalScreen}
      />
      <Stack.Screen
  name="AllPosts"
  component={AllPostsScreen}
  options={{ headerShown: false }}
/>
      {/* PrivacyPolicyScreen */}
      <Stack.Screen
        name="PrivacyPolicyScreen"
        component={PrivacyPolicyScreen}
      />
       <Stack.Screen
        name="TermsAndConditionsScreen"
        component={TermsAndConditionsScreen}
      />
       <Stack.Screen
        name="AboutFitlink"
        component={AboutFitlink}
      />
       <Stack.Screen
        name="Nutritionprofile"
        component={Nutritionprofile}
      />
      {/* Nutritionprofile */}
      {/* HelpAndSupport */}
       <Stack.Screen
        name="HelpAndSupport"
        component={HelpAndSupport}
      />
       <Stack.Screen
        name="NotificationPage"
        component={NotificationPage}
      />
       <Stack.Screen
        name="setting"
        component={setting}
      />
      {/* NotificationPage */}
      {/* HistoryWorkoutScreen */}
    </Stack.Navigator>
  );
}
