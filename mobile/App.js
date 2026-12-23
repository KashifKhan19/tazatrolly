import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/Ionicons';

import Header from './screens/header';
import SearchScreen from './screens/SearchResults';

import HomeScreen from './screens/HomeScreen';
import CartScreen from './screens/CartScreen';
import OrderScreen from './screens/OrderScreen';
import CategoriesScreen from './screens/CategoriesScreen';
import WishlistScreen from './screens/WishlistScreen';
import MenuScreen from './screens/MenuScreen';
import ProductDetailsScreen from './screens/ProductDetailsScreen';
import CheckoutScreen from './screens/CheckoutScreen';
import LoginScreen from './screens/LoginScreen';
import ForgotPassword from './screens/ForgotPassword';
import Register from './screens/RegisterScreen';
import ProfileScreen from './screens/ProfileScreen';
import CategoryProductsScreen from './screens/CategoryProductsScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const HomeStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="HomeScreen"
      component={HomeScreen}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name="Header"
      component={Header}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name="Search"
      component={SearchScreen}
    />
    <Stack.Screen
      name="Product Details"
      component={ProductDetailsScreen}
    />
    <Stack.Screen
      name="Checkout"
      component={CheckoutScreen}
    />
    <Stack.Screen
      name="LoginScreen"
      component={LoginScreen}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name="CategoryProductsScreen"
      component={CategoryProductsScreen}
      options={{ headerShown: false }}
    />
  </Stack.Navigator>
);

const MenuStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="MenuScreen"
      component={MenuScreen}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name="LoginScreen"
      component={LoginScreen}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name="ForgotPassword"
      component={ForgotPassword}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name="Register"
      component={Register}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name="HomeScreen"
      component={HomeScreen}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name="ProfileScreen"
      component={ProfileScreen}
      options={{ headerShown: false }}
    />
  </Stack.Navigator>
);

const CategoriesStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="Categories"
      component={CategoriesScreen}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name="CategoryProductsScreen"
      component={CategoryProductsScreen}
      options={{ headerShown: false }}
    />
  </Stack.Navigator>
);

const App = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        initialRouteName="Home"
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            let iconName;
            if (route.name === 'Home') {
              iconName = 'home-outline';
            } else if (route.name === 'Cart') {
              iconName = 'cart-outline';
            } else if (route.name === 'Order') {
              iconName = 'list-outline';
            } else if (route.name === 'Categories') {
              iconName = 'grid-outline';
            } else if (route.name === 'Wishlist') {
              iconName = 'heart-outline';
            } else if (route.name === 'Menu') {
              iconName = 'menu-outline';
            }
            return <Icon name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#42f44b',
          tabBarInactiveTintColor: 'gray',
          tabBarStyle: { paddingBottom: 10, height: 60 },
        })}
      >
        <Tab.Screen name="Home" component={HomeStack} options={{ headerShown: false }} />
        <Tab.Screen name="Cart" component={CartScreen} />
        <Tab.Screen name="Order" component={OrderScreen} />
        <Tab.Screen name="Categories" component={CategoriesStack} />
        <Tab.Screen name="Wishlist" component={WishlistScreen} />
        <Tab.Screen name="Menu" component={MenuStack} />
        {/* <Tab.Screen name="Header" component={Header} /> */}
        {/* <Tab.Screen name="Search" component={SearchScreen} /> */}

      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default App;
