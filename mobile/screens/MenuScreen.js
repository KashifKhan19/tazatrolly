import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, FlatList, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons'; // Example icon library
import API_URL from '../components/api';

const MenuScreen = () => {
  const navigation = useNavigation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState(null);
  const [name, setName] = useState();

  useEffect(() => {
    const checkLoginStatus = async () => {
      try {
        const token = await AsyncStorage.getItem('token');
        if (token) {
          setIsLoggedIn(true);
          const config = { headers: { Authorization: `Bearer ${token}` } };
          const response = await axios.get(`${API_URL}/users/me?timestamp=${Date.now()}`, config);
          setName(response.data.data.name)
        } else {
          setIsLoggedIn(false);
        }
      } catch (error) {
        console.error('Error checking login status:', error);
      }
    };

    checkLoginStatus();
  }, []);

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('token');
      setIsLoggedIn(false);
      setUserData(null);
      // Navigate to login screen after logout
      navigation.navigate('HomeScreen');
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  const menuItems = [
    {
      id: "profile",
      icon: 'person',
      title: "My Profile",
      onPress: () => isLoggedIn ? navigation.navigate('ProfileScreen') : navigation.navigate('LogIn'),
    },
    {
      id: "orders",
      icon: 'list',
      title: "My Orders",
      onPress: () => navigation.navigate('MyOrders'),
    },
    {
      id: "Shipping & Delivery",
      icon: 'local-shipping',
      title: "Shipping & Delivery",
      onPress: () => Alert.alert("Timely and reliable delivery is our priority. Our shipping policy covers the methods, costs, and timelines to ensure you know exactly what to expect. We work with trusted partners to bring your orders to you safely and efficiently. Should any issues arise, we’re here to assist with tracking, updates, or resolving delays."),
    },
    {
      id: "Returns & Exchanges",
      icon: "keyboard-return",
      title: "Returns & Exchanges",
      onPress: () => Alert.alert("We strive to ensure your satisfaction with every purchase. If something isn’t quite right, our returns policy is here to make things easy. We accept returns under specific conditions and aim to process them as quickly as possible. Our goal is to provide you with a hassle-free experience while resolving any issues to your satisfaction."),
    },
    {
      id: "Legal",
      icon: "format-align-justify",
      title: "Legal",
      onPress: () => Alert.alert("Our Terms of Service define the guidelines for using our platform. By accessing our website, you agree to these terms, which ensure a safe, fair, and transparent environment for all users. We encourage you to review this policy to understand your rights and responsibilities while engaging with our services."),
    },
    // {
    //   id: "call",
    //   icon: "call",
    //   title: "Call Us",
    //   onPress: () => navigation.navigate('CallUs'), 
    // },
    {
      id: "faqs",
      icon: "help",
      title: "FAQs",
      onPress: () => Alert.alert("Have questions? We’ve got you covered! Our Frequently Asked Questions section is designed to provide quick and clear answers to the most common queries about our platform, services, or products. Whether you're looking for help with an order, technical support, or general information, this section is here to save you time and provide clarity."),
    },
    {
      id: "logout",
      icon: "logout",
      title: "Logout",
      onPress: { handleLogout },
    },
  ];

  const renderUserSection = () => {
    if (isLoggedIn) {
      return (
        <View style={styles.userSection}>
          <Text style={styles.userName}>Salam, {name}</Text>
        </View>
      );
    } else {
      return (
        <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('LoginScreen')}>
          <Icon name="login" size={24} color="#333" />
          <Text style={styles.menuItemText}>  Sign In</Text>
        </TouchableOpacity>
      );
    }
  };

  return (
    <View style={styles.container}>
      {/* User Section */}
      {renderUserSection()}

      {/* Menu Items */}
      <FlatList
        data={menuItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.menuItem}
            onPress={item.onPress}
          >
            <View style={styles.menuItemContent}>
              <Icon name={item.icon} size={24} color="#333" style={styles.menuIcon} />
              <Text style={styles.menuItemText}>{item.title}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    padding: 20,
  },
  userSection: {
    marginBottom: 20,
  },
  userName: {
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 26
  },
  loginLink: {
    color: 'blue',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  menuItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuIcon: {
    marginRight: 10,
  },
  menuItemText: {
    fontSize: 16,
  },
});

export default MenuScreen;