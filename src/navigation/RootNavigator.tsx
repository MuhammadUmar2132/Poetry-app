import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import SplashScreen from '../screens/SplashScreen';
import MainTabs from './MainTabs';
import PoetryDetailScreen from '../screens/PoetryDetailScreen';
import CategoriesScreen from '../screens/CategoriesScreen';
import CategoryPoemsScreen from '../screens/CategoryPoemsScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Main" component={MainTabs} />
      <Stack.Screen
        name="Detail"
        component={PoetryDetailScreen}
        options={{ animation: 'slide_from_bottom' }}
      />
      <Stack.Screen name="CategoriesMenu" component={CategoriesScreen} />
      <Stack.Screen name="Category" component={CategoryPoemsScreen} />
    </Stack.Navigator>
  );
}
