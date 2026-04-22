import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import { useAuth } from '../contexts/AuthContext';
import CustomerHomeScreen from '../screens/customer/CustomerHomeScreen';
import SearchScreen from '../screens/customer/SearchScreen';
import ProfileScreen from '../screens/customer/ProfileScreen';
import JobListingsScreen from '../screens/customer/JobListingsScreen';
import BusinessDashboardScreen from '../screens/business/BusinessDashboardScreen';
import ManageProductsScreen from '../screens/business/ManageProductsScreen';
import ManagePromotionsScreen from '../screens/business/ManagePromotionsScreen';
import BusinessProfileScreen from '../screens/business/BusinessProfileScreen';

const Tab = createBottomTabNavigator();

export default function MainTabs() {
  const { profile } = useAuth();
  const isBusinessOwner = profile?.role === 'business_owner';

  if (isBusinessOwner) {
    return (
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            let iconName;
            if (route.name === 'Dashboard') iconName = 'dashboard';
            else if (route.name === 'Products') iconName = 'inventory';
            else if (route.name === 'Promotions') iconName = 'local-offer';
            else if (route.name === 'Profile') iconName = 'person';
            return <Icon name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#6200ee',
          tabBarInactiveTintColor: 'gray',
          headerStyle: { backgroundColor: '#6200ee' },
          headerTintColor: '#fff',
        })}
      >
        <Tab.Screen name="Dashboard" component={BusinessDashboardScreen} />
        <Tab.Screen name="Products" component={ManageProductsScreen} />
        <Tab.Screen name="Promotions" component={ManagePromotionsScreen} />
        <Tab.Screen name="Profile" component={BusinessProfileScreen} />
      </Tab.Navigator>
    );
  }

  // Customer tabs (including Jobs)
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'Home') iconName = 'home';
          else if (route.name === 'Search') iconName = 'search';
          else if (route.name === 'Jobs') iconName = 'work';
          else if (route.name === 'Profile') iconName = 'person';
          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#6200ee',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen name="Home" component={CustomerHomeScreen} />
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen name="Jobs" component={JobListingsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}