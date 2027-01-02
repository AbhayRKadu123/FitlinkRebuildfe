
// import React from 'react';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import { Ionicons } from '@react-native-vector-icons/ionicons';
// import workoutsnavigation from './workoutsnavigation';
// import HomeScreen from '../screens/main/HomeScreen';
// import WorkoutsScreen from '../screens/main/WorkoutsScreen';
// import HistoryScreen from '../screens/main/HistoryScreen';
// import ProfileScreen from '../screens/main/ProfileScreen';
// import HistoryNavigation from "../navigation/HistoryNavigation" 
// import ProfileNavigation from "../navigation/ProfileNavigator"
// import HomeNavigation from "../navigation/HomeNavigation"
// const Tab = createBottomTabNavigator();

// const tabIcons = {
//   Home: ['home-outline', 'home'],
//   Workouts: ['barbell-outline', 'barbell'],
//   History: ['calendar-outline', 'calendar'],
//   Profile: ['person-outline', 'person'],
// };

// export default function AppTabs() {
//   return (
//     <Tab.Navigator
//       screenOptions={({ route }) => ({
//         headerShown: false,
//         tabBarActiveTintColor: '#2563EB',
//         tabBarInactiveTintColor: '#8A94A6',
//         tabBarStyle: {
//           backgroundColor: '#FFFFFF',
//           borderTopColor: '#E8EDF5',
//           height: 62,
//           paddingTop: 7,
//           paddingBottom: 7,
//         },
//         tabBarLabelStyle: {
//           fontSize: 11,
//           fontWeight: '600',
//         },
//         tabBarIcon: ({ focused, color, size }) => {
//           const iconNames = tabIcons[route.name];

//           return (
//             <Ionicons
//               name={iconNames[focused ? 1 : 0]}
//               size={size}
//               color={color}
//             />
//           );
//         },
//       })}
//     >
//       <Tab.Screen name="Home" component={HomeNavigation} />
//       <Tab.Screen name="Workouts" component={workoutsnavigation} />
      
//       <Tab.Screen name="History" component={HistoryNavigation} />
//       <Tab.Screen name="Profile" component={ProfileNavigation} />
//     </Tab.Navigator>
//   );
// }
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import workoutsnavigation from './workoutsnavigation';
import HomeScreen from '../screens/main/HomeScreen';
import WorkoutsScreen from '../screens/main/WorkoutsScreen';
import HistoryScreen from '../screens/main/HistoryScreen';
import ProfileScreen from '../screens/main/ProfileScreen';
import HistoryNavigation from "../navigation/HistoryNavigation";
import ProfileNavigation from "../navigation/ProfileNavigator";
import HomeNavigation from "../navigation/HomeNavigation";
import FeedNavigation from "../navigation/FeedNavigation" // Import the AddPostScreen component
const Tab = createBottomTabNavigator();

const tabIcons = {
  Home: ['home-outline', 'home'],
  Workouts: ['barbell-outline', 'barbell'],
  Feed: ['people-outline', 'people'],
  History: ['calendar-outline', 'calendar'],
  Profile: ['person-outline', 'person'],
};

export default function AppTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#2563EB',
        tabBarInactiveTintColor: '#8A94A6',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: '#E8EDF5',
          height: 62,
          paddingTop: 7,
          paddingBottom: 7,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
        tabBarIcon: ({ focused, color, size }) => {
          const iconNames = tabIcons[route.name];

          return (
            <Ionicons
              name={iconNames[focused ? 1 : 0]}
              size={route.name === 'AddPost' ? 29 : size}
              color={color}
            />
          );
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeNavigation} />

      <Tab.Screen name="Workouts" component={workoutsnavigation} />

      {/* <Tab.Screen
  name="AddPost"
  component={AddPostScreen}
  options={{ tabBarLabel: 'Add Post' }}
/> */}
<Tab.Screen
  name="Feed"
  component={FeedNavigation}
  options={{ tabBarLabel: 'Feed' }}
/>
      <Tab.Screen name="History" component={HistoryNavigation} />

      <Tab.Screen name="Profile" component={ProfileNavigation} />
    </Tab.Navigator>
  );
}