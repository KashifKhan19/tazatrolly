import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Text, FlatList, ScrollView, Image } from 'react-native';
import Header from './header';
import BannerCarousel from '../components/BannerCarousel';
import CategoriesGrid from '../components/CategoriesGrid';
import ProductCard from '../components/ProductCard';
import { fetchProducts } from '../components/api';

import vBanner1 from '../assets/Vertical Breakfast.png';
import vBanner2 from '../assets/Vertical grocery.png';

const HomeScreen = () => {
  const [products, setProducts] = useState([]);
  const [newProducts, setNewProducts] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    const getProducts = async () => {
      const results = await fetchProducts();
      const filteredProducts = results
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 8);
      setProducts(filteredProducts);

      const filterNewProducts = () => {
        const currentDate = new Date();
        return results.filter((product) => {
          const createdDate = new Date(product.createdAt);
          const timeDifference = currentDate - createdDate; // Difference in milliseconds
          const daysDifference = timeDifference / (1000 * 3600 * 24); // Convert to days
          return daysDifference <= 30; // Only show products created within the last 30 days
        }).slice(0, 10);
      };

      const newProds = filterNewProducts();
      setNewProducts(newProds);

      const featuredProds = results.slice(3, 20);
      setFeaturedProducts(featuredProds);
    };

    getProducts();
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.scrollView}>
      <Header />
      <BannerCarousel />
      <CategoriesGrid />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Popular Products</Text>
        <FlatList
          data={products}
          numColumns={2}
          keyExtractor={(item) => item._id.toString()}
          renderItem={({ item }) => <ProductCard product={item} />}
          contentContainerStyle={styles.grid}
          columnWrapperStyle={styles.columnWrapper}
          scrollEnabled={false} // Disable scrolling for the inner FlatList
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>New Products</Text>
        <FlatList
          data={newProducts}
          numColumns={2}
          keyExtractor={(item) => item._id.toString()}
          renderItem={({ item }) => <ProductCard product={item} />}
          contentContainerStyle={styles.grid}
          columnWrapperStyle={styles.columnWrapper}
          scrollEnabled={false} // Disable scrolling for the inner FlatList
        />
      </View>

      <View style={styles.vBanner}>
        <Image source={vBanner1} style={styles.image} />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Featured Products</Text>
        <FlatList
          data={featuredProducts}
          numColumns={2}
          keyExtractor={(item) => item._id.toString()}
          renderItem={({ item }) => <ProductCard product={item} />}
          contentContainerStyle={styles.grid}
          columnWrapperStyle={styles.columnWrapper}
          scrollEnabled={false} // Disable scrolling for the inner FlatList
        />
      </View>

      <View style={styles.vBanner}>
        <Image source={vBanner2} style={styles.image} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flexGrow: 1,
    paddingHorizontal: 10,
  },
  section: {
    width: '100%',
    backgroundColor: 'white',
    marginVertical: 10,
    padding: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  grid: {
    justifyContent: 'space-between',
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  vBanner: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '70%',
    height: 600,
    objectFit: 'fill',
  },
});

export default HomeScreen;
