import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

import API_URL from '../components/api';

const WishlistScreen = () => {
  const [wishlist, setWishlist] = useState([]);
  const [token, setToken] = useState(null);

  const fetchData = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      setToken(token);

      const config = { headers: { Authorization: `Bearer ${token}` } };
      const wishlistResponse = await axios.get(API_URL + '/wishlist/', config);

      if (wishlistResponse.status === 404 || !wishlistResponse.data.success) {
        setWishlist([]); // Set wishlist to an empty array
        return;
      }

      // Set wishlist data if successful
      setWishlist(wishlistResponse.data.wishlist || []);
    } catch (error) {
      // Check for 404 error
      if (error.response && error.response.status === 404) {
        console.log('Wishlist not found. Setting as empty.');
        setWishlist([]); // Set wishlist to an empty array
      } else {
        console.error('Error fetching data:', error);
      }
    }
  };


  useEffect(() => {

    fetchData();
  }, []);

  const onRefresh = useCallback(() => {
    fetchData();

  }, []);

  const handleClearWishlist = async (itemId) => {
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      await axios.delete(`${API_URL}/wishlist/clear`, config);
      setWishlist([]);

    } catch (error) {
      console.error('Error clearing wishlist:', error);
    }
  };
  const toggleEditing = () => {
    setEditing(!editing);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Wishlist</Text>
      {wishlist.length > 0 ? (
        <>
          <FlatList
            data={wishlist}
            keyExtractor={(item) => item._id} // Ensure the key is unique and matches item._id
            renderItem={({ item }) => (
              <View style={styles.wishlistItem}>
                <Image
                  source={{ uri: item.image }}
                  style={styles.wishlistItemImage}
                />
                <View style={styles.wishlistItemDetails}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.description}>{item.description}</Text>
                  <Text style={styles.price}>Rs: {item.price.toFixed(2)}</Text>
                </View>
              </View>
            )}
          />

          <TouchableOpacity
            onPress={handleClearWishlist}
            style={styles.clearWishlistButton}
          >
            <Text style={styles.buttonText}>Clear Wishlist</Text>
          </TouchableOpacity>
        </>
      ) : (
        <Text style={styles.noItems}>No items in wishlist.</Text>
      )}
      <TouchableOpacity style={styles.clearCartButton} onPress={onRefresh}>
        <Text style={styles.clearCartButtonText}>Refresh Cart</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  wishlistItem: {
    flexDirection: 'row',
    marginBottom: 20,
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 10,
    elevation: 5,
  },
  wishlistItemImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
    marginRight: 10,
  },
  wishlistItemDetails: {
    flex: 1,
    justifyContent: 'center',
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginVertical: 5,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007bff',
  },
  removeButton: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ff0000',
    padding: 10,
    borderRadius: 5,
  },
  clearWishlistButton: {
    backgroundColor: '#007bff',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
  noItems: {
    fontSize: 18,
    color: '#666',
    textAlign: 'center',
    marginTop: 20,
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
    textAlign: 'center'
  },
});

export default WishlistScreen;
