import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, RefreshControl, Image, StyleSheet, TouchableOpacity, Alert, ScrollView, FlatList, ActivityIndicator } from 'react-native';

import { fetchCart, removeItemFromCart, clearCart } from '../components/api';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';


const CartScreen = () => {
  const [cart, setCart] = useState([]);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigation = useNavigation();

  const initialize = async () => {
    try {
      const storedToken = await AsyncStorage.getItem('token'); // Await the resolved value
      if (!storedToken) {
        const guestCart = await AsyncStorage.getItem('guestCart');
      const storedCart = guestCart ? JSON.parse(guestCart) : [];
        setCart(storedCart);
      } else {
        setToken(storedToken);
      }
    } catch (error) {
      console.error('Error accessing AsyncStorage:', error);
    } finally {
      setLoading(false); // Ensure loading is set to false after processing
    }
  };

  const getCart = async () => {
    try {
      const cartData = await fetchCart(token);
      setCart(cartData);
    } catch (err) {
      setError(err.response?.data?.message || 'Error fetching cart');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    onRefresh();
    initialize();
  }, []);

  const onRefresh = useCallback(() => {
    if (token) {
      console.log(cart.cartTotal)
      getCart();
    } else {
      initialize();

    }
  }, []);

  useEffect(() => {
    if (token) {
      getCart();
    }
  }, [token]);

  // const handleRemoveItem = async (index) => {
  //   if (!token) {
  //     const updatedCart = cart.filter((_, i) => i !== index);
  //     setCart(updatedCart);
  //     AsyncStorage.setItem('guestCart', JSON.stringify(updatedCart));
  //   } else {
  //     try {
  //       const productId = cart[index].id;
  //       const updatedCart = await removeItemFromCart(productId, token);
  //       setCart(updatedCart);
  //     } catch (err) {
  //       Alert.alert(err.response?.data?.message || 'Error removing item');
  //     }
  //   }
  // };

  const handleClearCart = async () => {
    if (!token) {
      setCart([]);
      AsyncStorage.removeItem('guestCart');
    } else {
      try {
        const updatedCart = await clearCart(token);
        setCart(updatedCart);
      } catch (err) {
        Alert.alert(err.response?.data?.message || 'Error clearing cart');
      }
    }
  };

  const handlePlaceOrder = () => {
    if (token && cart) {
      navigation.navigate('Home', { screen: 'Checkout' });
      return;
    }
    if (cart.length > 0) {
      navigation.navigate('Home', { screen: 'Checkout' });
    } else {
      Alert.alert('Your cart is empty!');
    }
  };


  const calculateTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  if (loading) {
    return <ActivityIndicator size="large" color="#0000ff" />;
  }

  if (error) {
    return <Text style={{ color: 'red' }}>{error}</Text>;
  }

  return (

    <View style={styles.container}>

      {/* Cart Items */}
      {token ? (
        <FlatList
          style={styles.cartList}
          data={cart.items}
          keyExtractor={(item, index) => item.id || index.toString()}
          renderItem={({ item, index }) => (
            <View style={styles.cartItem}>
              {/* Product Image */}
              <Image source={{ uri: item.image?.[0] }} style={styles.productImage} />

              {/* Product Details */}
              <View style={styles.productDetails}>
                <Text style={styles.productTitle}>{item.productTitle}</Text>
                <Text style={styles.productPrice}>Rs: {item.price.toFixed(2)}</Text>
              </View>

              {/* Quantity Control */}
              <View style={styles.quantityControl}>
                <Text>Quantity: {item.quantity}</Text>
              </View>
            </View>
          )}
        />
      ) :
        (
          <FlatList
            style={styles.cartList}
            data={cart}
            keyExtractor={(item, index) => item.id || index.toString()}
            renderItem={({ item, index }) => (
              <View style={styles.cartItem}>
                {/* Product Image */}
                <Image source={{ uri: item.images[0] }} style={styles.productImage} />

                {/* Product Details */}
                <View style={styles.productDetails}>
                  <Text style={styles.productTitle}>{item.productTitle}</Text>
                  <Text style={styles.productPrice}>Rs: {item.price.toFixed(2)}</Text>
                </View>

                {/* Quantity Control */}
                <View style={styles.quantityControl}>
                  <Text>Quantity: {item.quantity}</Text>
                </View>
              </View>
            )}
          />
        )}

      {/* Checkout Section */}
      <View style={styles.checkoutSection}>
        {token ? (
          <Text style={styles.totalPrice}>Total: Rs: {cart.cartTotal}</Text>
        ) :
          (
            <Text style={styles.totalPrice}>Total: Rs: {calculateTotal().toFixed(2)}</Text>

          )}

        <TouchableOpacity style={styles.checkoutButton} onPress={handlePlaceOrder}>
          <Text style={styles.checkoutButtonText}>Proceed to Checkout</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.clearCartButton} onPress={handleClearCart}>
          <Text style={styles.clearCartButtonText}>Clear Cart</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.clearCartButton} onPress={onRefresh}>
          <Text style={styles.clearCartButtonText}>Refresh Cart</Text>
        </TouchableOpacity>
      </View>
    </View>

  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f9f9f9', // Light background color for the screen
    paddingVertical: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 10,
  },
  cartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff', // White background for card
    padding: 10,
    marginHorizontal: 10,
    marginVertical: 5,
    borderRadius: 10, // Rounded corners for card
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2, // Shadow for Android
  },
  productImage: {
    width: 50,
    height: 50,
    borderRadius: 8, // Rounded corners for images
    marginRight: 10,
  },
  productDetails: {
    flex: 1, // Ensures text occupies remaining space
  },
  productTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  productPrice: {
    fontSize: 14,
    color: '#888', // Lighter text color for price
    marginVertical: 2,
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },
  totalPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333', // Darker text color for total price
  },
  checkoutSection: {
    padding: 15,
    backgroundColor: '#fff', // White background for checkout section
    margin: 10,
    borderRadius: 10, // Rounded corners
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2, // Shadow for Android
    bottom: 0
  },
  checkoutButton: {
    backgroundColor: '#ff4757', // Red color for checkout button
    borderRadius: 10, // Rounded corners for button
    paddingVertical: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  checkoutButtonText: {
    color: '#fff', // White text for button
    fontSize: 18,
    fontWeight: 'bold',
  },
  clearCartButton: {
    backgroundColor: '#ddd',
    borderRadius: 10,
    paddingVertical: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  clearCartButtonText: {
    color: '#000',
    fontSize: 14,
  },
});

export default CartScreen;
