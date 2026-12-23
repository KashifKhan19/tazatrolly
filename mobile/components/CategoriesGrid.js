import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { fetchCategories } from './api';

const CategoriesGrid = () => {
    const navigation = useNavigation();
    const [categories, setCategories] = useState([]);

    const handleCategoryPress = (categoryId) => {
        navigation.navigate('CategoryProductsScreen', { categoryId });
    };

    useEffect(() => {
        const getCategories = async () => {
            try {
                const results = await fetchCategories(); // Await the promise
                const categoriesData = results.slice(0, 4); // Limit to first 5 categories
                setCategories(categoriesData); // Set the categories data
            } catch (error) {
                console.error('Failed to fetch categories:', error);
            }
        };

        getCategories();
    }, []);

    return (
        <View style={styles.container}>
            <Text style={styles.sectionTitle}>FEATURED CATEGORIES</Text>
            <View style={styles.grid}>
                {categories.map((category) => (
                    <TouchableOpacity key={category._id} onPress={() => handleCategoryPress(category._id)}>
                        <View style={styles.gridItem}>
                            <Image source={{ uri: category.images[0] }} style={styles.image} />
                            <Text style={styles.name}>{category.name}</Text>
                        </View>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'column',
        width: '100%',
        backgroundColor: 'white',
        marginVertical: 10,
        paddingHorizontal: 5,
        padding: 10,
        borderRadius: 30
    },
    grid: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        padding: 10
    },
    gridItem: {
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 5,
        height: 80,
        width: 70
    },
    image: {
        width: 50,
        height: 50,
    },
    name: {
        fontSize: 10,
        textAlign: 'center',
        lineHeight: 18, // Controls spacing between lines if wrapping
        flexWrap: 'wrap', // Ensures wrapping within container
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 10,
        textAlign: 'center',
    },
});

export default CategoriesGrid;
