
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import FeedScreen from '../screens/main/FeedScreen';
import AddPostScreen from "../screens/main/Feedscreensubscreen/AddPostScreen"

const Stack = createNativeStackNavigator();

export default function FeedNavigation() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="FeedHome" component={FeedScreen} />
      <Stack.Screen name="CreatePost" component={AddPostScreen} />
    </Stack.Navigator>
  );
}
