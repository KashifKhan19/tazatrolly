import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, FlatList, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { fetchCategories } from '../components/api';

const CategoriesScreen = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigation = useNavigation();

  useEffect(() => {
    const getCategories = async () => {
      try {
        const categoriesData = await fetchCategories();
        setCategories(categoriesData);
      } catch (err) {
        setError('Error fetching categories');
      } finally {
        setLoading(false);
      }
    };

    getCategories();
  }, []);

  const handleCategoryPress = (categoryId) => {
    navigation.navigate('CategoryProductsScreen', { categoryId });

  };

  if (loading) {
    return <ActivityIndicator size="large" color="#0000ff" />;
  }

  if (error) {
    return <Text style={{ color: 'red', textAlign: 'center' }}>{error}</Text>;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={categories}
        keyExtractor={(item) => item._id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.categoryButton}
            onPress={() => handleCategoryPress(item._id)}
          >
            <View style={styles.grid}>
              <Image source={{ uri: item.images[0] }} style={styles.image} />
              <Text style={styles.categoryText}>{item.name}</Text>
          </View>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  list: {
    justifyContent: 'center',
  },
  categoryButton: {
    backgroundColor: '#edeef0',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  categoryText: {
    color: 'black',
    fontSize: 18,
  },
  image: {
    width: 50,
    height: 50,
    borderRadius: 10,
    marginBottom: 5
  },
  grid: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
},
});

export default CategoriesScreen;
