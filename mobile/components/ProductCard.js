import React, { useState, useEffect } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

import API_URL from './api';

const ProductCard = ({ product, }) => {
  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigation = useNavigation();

  useEffect(() => {
    const checkLoginStatus = async () => {
      const token = await AsyncStorage.getItem('token');
      setIsLoggedIn(!!token);
    };
    checkLoginStatus();
  }, [product._id]);

  const handleAddToCart = async () => {
    if (!isLoggedIn) {
      try {
        const cartItem = {
          productTitle: product.name,
          price: product.price,
          productId: product._id,
          quantity: 1,
          images: [selectedImage],
        };

        // Retrieve the existing cart from AsyncStorage or initialize it as an empty array
        const cartData = await AsyncStorage.getItem('guestCart');
        const existingCart = cartData ? JSON.parse(cartData) : [];

        // Check if the product is already in the cart
        const itemIndex = existingCart.findIndex(
          (item) => item.productId === cartItem.productId
        );

        if (itemIndex !== -1) {
          // Update the quantity if the product already exists in the cart
          existingCart[itemIndex].quantity += 1;
        } else {
          // Add the new product to the cart
          existingCart.push(cartItem);
        }

        // Save the updated cart back to AsyncStorage
        await AsyncStorage.setItem('guestCart', JSON.stringify(existingCart));
        alert('Product added to guest cart!');
      } catch (error) {
        console.error('Error handling guest cart:', error);
        alert('Failed to add product to guest cart!');
      }
      return;
    }

    // Logged-in user logic
    try {
      const token = await AsyncStorage.getItem('token');
      await axios.post(
        `${API_URL}/cart/add`,
        {
          productTitle: product.name,
          price: product.price,
          quantity: 1,
          productId: product._id,
          images: [selectedImage],
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      alert('Product added to cart!');
    } catch (error) {
      console.error('There was an error adding the product to the cart!', error);
      alert('Failed to add product to cart!');
    }
  };

  const handlePress = () => {
    navigation.navigate('Product Details', { productId: product._id });
  };

  return (
    <TouchableOpacity style={styles.card} onPress={handlePress}>
      <Image source={{ uri: selectedImage }} style={styles.image} />
      <View style={styles.cardBody}>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={[styles.stock, { color: product.stock > 0 ? 'green' : 'red' }]}>
          {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
        </Text>
        <Text style={styles.rating}>
          {'★'.repeat(Math.round(product.rating)) + '☆'.repeat(5 - Math.round(product.rating))}
        </Text>
        <View style={styles.priceContainer}>
          {product.discount > 0 ? (
            <>
              <Text style={styles.originalPriceCut}>Rs: {product.price}</Text>
              <Text style={styles.discountedPrice}>Rs: {product.price - product.discount}</Text>
            </>
          ) : (
            <Text style={styles.discountedPrice}>Rs: {product.price}</Text>
          )}
        </View>
      </View>
      <TouchableOpacity style={styles.actionBtn} onPress={handleAddToCart}>
        <Icon name="cart-plus" size={16} color="#fff" />
        <Text style={styles.actionBtnText}>Add to Cart</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '50%',
    margin: 5,
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 2,
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 10,
  },
  cardBody: {
    alignItems: 'flex-start',
    width: '100%',
    paddingLeft: 10,
    alignItems: 'center'
  },
  name: {
    marginTop: 10,
    fontSize: 16,
    textAlign: 'center',

  },
  stock: {
    fontSize: 16,
    marginVertical: 5,
  },
  rating: {
    fontSize: 16,
    color: '#ffc107',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  originalPriceCut: {
    textDecorationLine: 'line-through',
    opacity: 0.5,
    fontSize: 14,
  },
  discountedPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 5,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#28a745',
    borderRadius: 4,
    paddingVertical: 5,
    paddingHorizontal: 10,
    marginTop: 10,
    padding: 10
  },
  actionBtnText: {
    color: '#fff',
    marginLeft: 5,
  },
});

export default ProductCard;
