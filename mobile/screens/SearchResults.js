import React, { useState } from 'react';
import { View, TextInput, FlatList, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { fetchProducts } from '../components/api'; // Import your search API function

const SearchScreen = ({ navigation }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  const handleSearchChange = async (text) => {
    setSearchTerm(text);
    if (text) {
      try {
        const results = await fetchProducts(); // Fetch all products
        const products = results;
        const filteredResults = products.filter((item) => 
          item.name.toLowerCase().includes(text.toLowerCase()
      ));
        setSearchResults(filteredResults); // Set the filtered results
      } catch (error) {
        console.error('Error fetching filtered products:', error);
        setSearchResults([]);
      }
    } else {
      setSearchResults([]); // Clear results if the search bar is empty
    }
  };
  

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchInput}
        placeholder="Search for products..."
        value={searchTerm}
        onChangeText={handleSearchChange}
      />
      <FlatList
        data={searchResults}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => navigation.navigate('Product Details', { productId: item._id })}>
            <View style={styles.productItem}>
              <Image source={{ uri: item.images[0] }} style={styles.productImage} />
              <Text style={styles.productName}>{item.name}</Text>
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
    padding: 20,
  },
  searchInput: {
    padding: 10,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 10,
  },
  productItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  productImage: {
    width: 50,
    height: 50,
    marginRight: 10,
  },
  productName: {
    fontSize: 16,
  },
});

export default SearchScreen;
