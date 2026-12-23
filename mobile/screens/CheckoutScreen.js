import React, { useState, useEffect } from 'react';
import { View, Image, ScrollView, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { fetchCartCheckout, placeOrder } from '../components/api'; // Assume these functions are defined in your api.js

const CheckoutScreen = () => {
    const [cartItems, setCartItems] = useState([]);
    const [orderDetails, setOrderDetails] = useState({
        fullName: '',
        billingAddress: '',
        city: '',
        province: '',
        zipcode: '',
        country: 'Pakistan',
        phone: '',
        email: '',
    });
    const [paymentMethod, setPaymentMethod] = useState('COD');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [isPlacingOrder, setIsPlacingOrder] = useState(false);
    const [total, setTotal] = useState(0);

    const navigation = useNavigation();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const cartData = await fetchCartCheckout();
                setCartItems(cartData.items || []);
            } catch (err) {
                setError('Failed to load cart items');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    useEffect(() => {
        const calculateTotal = () => {
            const newTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
            setTotal(newTotal);
        };

        calculateTotal();
    }, [cartItems]);

    const handleInputChange = (name, value) => {
        setOrderDetails({ ...orderDetails, [name]: value });
    };

    const handlePlaceOrder = async () => {
        if (isPlacingOrder) return;
        setIsPlacingOrder(true);

        try {
            await placeOrder(orderDetails, cartItems, paymentMethod);
            Alert.alert('Order placed successfully!');
            setCartItems([]);
            navigation.navigate('Cart');
        } catch (err) {
            Alert.alert('Failed to place order.');
        } finally {
            setIsPlacingOrder(false);
        }
    };

    if (loading) return <Text>Loading...</Text>;
    if (error) return <Text>{error}</Text>;

    return (
        <View style={styles.container}>
            <View style={styles.orderSummary}>
                <Text style={styles.header}>Your Order    *Total: {total}*</Text>
                <FlatList
                    data={cartItems}
                    keyExtractor={(item) => item.productId.toString()}
                    renderItem={({ item }) => (
                        <View style={styles.orderItem}>
                            <Image source={{ uri: item.images?.[0] || item.image?.[0] }} style={styles.productImage} />
                            <View>
                                <Text>{item.productTitle}</Text>
                                <Text>Quantity: {item.quantity}</Text>
                                <Text>Price: Rs {item.price}</Text>
                            </View>
                        </View>
                    )}
                />
            </View>

            <ScrollView style={styles.billingInfo}>
                <Text style={styles.header}>Billing Information</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Full Name"
                    value={orderDetails.fullName}
                    onChangeText={(text) => handleInputChange('fullName', text)}
                />
                <TextInput
                    style={styles.input}
                    placeholder="Billing Address"
                    value={orderDetails.billingAddress}
                    onChangeText={(text) => handleInputChange('billingAddress', text)}
                />
                <TextInput
                    style={styles.input}
                    placeholder="City"
                    value={orderDetails.city}
                    onChangeText={(text) => handleInputChange('city', text)}
                />
                <TextInput
                    style={styles.input}
                    placeholder="Province"
                    value={orderDetails.province}
                    onChangeText={(text) => handleInputChange('province', text)}
                />
                <TextInput
                    style={styles.input}
                    placeholder="Zipcode"
                    value={orderDetails.zipcode}
                    onChangeText={(text) => handleInputChange('zipcode', text)}
                />
                <TextInput
                    style={styles.input}
                    placeholder="Country"
                    value={orderDetails.country}
                    onChangeText={(text) => handleInputChange('country', text)}
                />
                <TextInput
                    style={styles.input}
                    placeholder="Phone Number"
                    value={orderDetails.phone}
                    onChangeText={(text) => handleInputChange('phone', text)}
                />
                <TextInput
                    style={styles.input}
                    placeholder="Email"
                    value={orderDetails.email}
                    onChangeText={(text) => handleInputChange('email', text)}
                />

                <View style={styles.paymentMethod}>
                    <Text style={styles.header}>Payment Method</Text>
                    <TouchableOpacity
                        style={styles.radioBtn}
                        onPress={() => setPaymentMethod('COD')}
                    >
                        <Text style={styles.radioText}>
                            {paymentMethod === 'COD' ? '●' : '○'} Cash on Delivery
                        </Text>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity
                    style={styles.placeOrderButton}
                    onPress={handlePlaceOrder}
                    disabled={isPlacingOrder}
                >
                    <Text style={styles.placeOrderButtonText}>
                        {isPlacingOrder ? 'Placing Order...' : 'Place Order'}
                    </Text>
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f5f5f5',
    },
    orderSummary: {
        marginBottom: 20,
        height: 200
    },
    billingInfo: {
        marginBottom: 20,
    },
    header: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    orderItem: {
        padding: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
        flexDirection: 'row'
    },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 5,
        padding: 10,
        marginBottom: 10,
        backgroundColor: '#fff',
    },
    paymentMethod: {
        marginBottom: 20,
    },
    radioBtn: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    radioText: {
        fontSize: 18,
    },
    placeOrderButton: {
        backgroundColor: '#ff4757',
        padding: 15,
        borderRadius: 5,
        alignItems: 'center',
    },
    placeOrderButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    productImage: {
        width: 50,
        height: 50,
        borderRadius: 8, // Rounded corners for images
        marginRight: 10,
    },
});

export default CheckoutScreen;
