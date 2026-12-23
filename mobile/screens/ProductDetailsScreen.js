import React, { useState, useEffect } from 'react';
import { View, Text, Image, ScrollView, StyleSheet, TouchableOpacity, ActivityIndicator, FlatList, Alert } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/FontAwesome';

import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

import API_URL from '../components/api';

const ProductDetailsScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { productId } = route.params;

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        const response = await axios.get(`${API_URL}/products/${productId}/related`);
        if (response.data && response.data.success) {
          setProduct(response.data.data.product);
          setRelatedProducts(response.data.data.relatedProducts);
          setSelectedImage(response.data.data.product.images[0]);
        }
      } catch (error) {
        console.error("Error fetching product details", error);
      }
    };

    const checkLoginStatus = async () => {
      const token = await AsyncStorage.getItem('token');
      setIsLoggedIn(!!token);
    };

    fetchProductDetails();
    checkLoginStatus();
  }, [productId]);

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


  const handleAddToWishlist = async () => {
    if (!isLoggedIn) {
      Alert.alert('Please login to add to wishlist');
      return;
    }
    try {
      await axios.post(
        `${API_URL}/wishlist/add`,
        { productId: product._id },
        {
          headers: {
            Authorization: `Bearer ${await AsyncStorage.getItem('token')}`,
          },
        }
      );
      Alert.alert('Product added to wishlist!');
    } catch (error) {
      console.error('Error adding product to wishlist', error);
      Alert.alert('Failed to add product to wishlist!');
    }
  };

  const handleIncrease = () => {
    if (quantity < 10) {
      setQuantity(quantity + 1);
    }
  };

  const handleDecrease = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  if (!product) {
    return <ActivityIndicator size="large" color="#0000ff" />;
  }
  const handlePress = () => {
    navigation.navigate('Product Details', { productId: product._id });
  };

  return (
    <ScrollView>
      <View style={styles.container}>
        <View style={styles.productHeader}>
          <Image source={{ uri: selectedImage }} style={styles.productImageLarge} />
          <View style={styles.productInfo}>
            <Text style={styles.productName}>{product.name}</Text>
            <View style={styles.brandRating}>
              <Text>Brand: <Text style={{ fontWeight: 'bold' }}>{product.brand}</Text></Text>
              <Text>
                <Text style={{ color: '#ffb400' }}>
                  {'★'.repeat(Math.round(product.rating))}{'☆'.repeat(5 - Math.round(product.rating))}
                </Text>
                {product.rating.toFixed(1)}
              </Text>
            </View>
            <View style={styles.productPrice}>
              {product.discount > 0 ? (
                <>
                  <Text>Rs: </Text>
                  <Text style={{ textDecorationLine: 'line-through' }}>{product.price}</Text>
                  <Text style={styles.discountedPrice}>{product.price - product.discount}</Text>
                </>
              ) : (
                <Text>Rs: {product.price}</Text>
              )}
            </View>
            <Text style={[{ color: product.stock > 0 ? 'green' : 'red' }]}>
              {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
            </Text>
          </View>
          <View style={styles.productActions}>
            <View style={{ flexDirection: 'row', gap: 15, marginVertical: 10, justifyContent: 'center', alignItems: 'center' }}>
              <TouchableOpacity style={styles.quantityBtn} onPress={handleDecrease} disabled={quantity <= 1}>
                <Text style={{ fontSize: 16 }}>-</Text>
              </TouchableOpacity>
              <Text style={{ fontSize: 16 }}>{quantity}</Text>
              <TouchableOpacity style={styles.quantityBtn} onPress={handleIncrease} disabled={quantity >= 10}>
                <Text style={{ fontSize: 16 }}>+</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={[styles.actionBtn, { backgroundColor: '#28a745' },]} onPress={handleAddToCart}>
              <Icon name="cart-plus" size={16} color="#fff" />
              <Text style={styles.actionBtnText}>Add to Cart</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionBtn, { backgroundColor: '#c2c2c2' },]} onPress={handleAddToWishlist}>
              <Icon name="heart" size={16} color="#fff" />
              <Text>Add to Wishlist</Text>
            </TouchableOpacity>
            <View style={styles.productDescription}>
              <Text style={{ fontSize: 16, fontWeight: 'bold', marginVertical: 10 }}>About this item</Text>
              <Text style={{ fontSize: 12, padding: 5 }}>{product.description}</Text>
            </View>
          </View>
        </View>
        <ScrollView style={styles.relatedProducts}>
          <Text style={{ fontSize: 16, fontWeight: 'bold', marginVertical: 10 }}>Related Products</Text>
          {relatedProducts.length > 0 ? (
            <FlatList data={relatedProducts}
              horizontal
              keyExtractor={(item) => item._id.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.relatedProductCard}
                  onPress={handlePress}
                >
                  <Image source={{ uri: item.images[0] }} style={styles.relatedProductImage} />
                  <Text style={styles.relatedProductName}>{item.name}</Text>
                  <Text style={[{ color: product.stock > 0 ? 'green' : 'red' }]}>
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
                  <TouchableOpacity style={styles.actionBtn} onPress={handleAddToCart}>
                    <Icon name="cart-plus" size={16} color="#fff" />
                    <Text style={styles.actionBtnText}>Add to Cart</Text>
                  </TouchableOpacity>
                </TouchableOpacity>
              )}
              contentContainerStyle={styles.relatedProductsList} />

          ) : (
            <Text style={styles.noRelatedProducts}>No related products found.</Text>
          )}
        </ScrollView>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  productHeader: {
    flexDirection: 'column',
    width: '95%',
    marginBottom: 20,
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 2,
    alignItems: 'center'
  },
  productImageLarge: {
    width: '90%',
    height: 300,
    resizeMode: 'cover',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 2,
    marginVertical: 10,
  },
  productInfo: {
    width: '90%',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: 5
  },
  productName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,

  },
  brandRating: {
    flexDirection: 'row',
    gap: 10
  },
  productPrice: {
    flexDirection: 'row',
    gap: 10
  },
  quantityBtn: {
    width: 30,
    height: 30,
    fontWeight: 'bold',
    borderRadius: '100%',
    backgroundColor: '#f4f4f4',
    color: '#333',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 2,
  },
  productActions: {
    width: '80%',
    marginVertical: 20
  },
  actionBtnText: {
    color: '#fff',
    marginLeft: 5,
  },

  productDescription: {
    backgroundColor: 'white',
    width: '100%',
    marginVertical: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 2,
    padding: 10,
    borderRadius: 10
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
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#28a745',
    borderRadius: 4,
    paddingVertical: 10,
    paddingHorizontal: 10,
    marginTop: 10,
    gap: 5,
    padding: 10
  },
  actionBtnText: {
    color: '#fff',
    marginLeft: 5,
  },
  relatedProductsList: {
    justifyContent: 'flex-start',
    height: 300,
    gap: 0
  },

  relatedProductCard: {
    width: 200,
    backgroundColor: '#fff',
    borderRadius: 5,
    padding: 10,
    marginRight: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4, elevation: 2,
  },
  relatedProductImage: { width: 100, height: 100, resizeMode: 'contain', marginBottom: 10, },
  relatedProductName: {

    fontSize: 16,
    textAlign: 'center',
    flexWrap: 'wrap', // Ensure text wraps
    maxWidth: '70%', // Limit the width to wrap text
  }, noRelatedProducts: { fontSize: 16, color: 'grey', textAlign: 'center', },
})


export default ProductDetailsScreen;