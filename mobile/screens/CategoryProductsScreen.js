import React, { useState, useEffect } from 'react';
import { useRoute, } from '@react-navigation/native';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

import API_URL from '../components/api';

const CategoryProductsScreen = () => {
    const route = useRoute();
    const { categoryId } = route.params;
    const [products, setProducts] = useState([]);
    const [categoryName, setCategoryName] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCategoryProducts = async () => {
            try {
                const response = await axios.get(`${API_URL}/category/${categoryId}/products`);
                const fetchedProducts = response.data.data.products || [];
                setProducts(fetchedProducts);
                setCategoryName(response.data.data.category.name || '');
                setLoading(false);
            } catch (error) {
                console.error('Error fetching category products:', error);
                setLoading(false);
            }
        };

        fetchCategoryProducts();
    }, [categoryId]);

    return (
        <View style={styles.container}>
            {loading ? (
                <ActivityIndicator size="large" color="#0000ff" />
            ) : (
                <>
                    <Text style={styles.categoryName}>{categoryName}</Text>
                    <FlatList
                        data={products}
                        numColumns={2}
                        renderItem={({ item }) => <ProductCard product={item} />}
                        keyExtractor={(item) => item._id.toString()}
                        contentContainerStyle={styles.grid}
                    />
                </>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#f5f5f5',
    },
    categoryName: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 16,
        textAlign: 'center',
    },
    grid: {
        alignItems: 'center',
    },
});

export default CategoryProductsScreen;
