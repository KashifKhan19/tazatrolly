import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity } from 'react-native';
import axios from 'axios'; // Assuming axios is installed for making API requests

import API_URL from '../components/api';

const OrderScreen = ({ orderId }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [orderDetails, setOrderDetails] = useState();
  const [isLoading, setIsLoading] = useState(false);

  const fetchOrderDetails = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(`${API_URL}/order/order-status/${searchTerm}`);
      if (response.data.success) {
        setOrderDetails(response.data.order);
      } else {
        setOrderDetails("No Order Found!");
      }
    } catch (error) {
      console.error('Error fetching order details:', error);
      setOrderDetails(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (orderId) {
      fetchOrderDetails();
    }
  }, [orderId]);

  const handleSearchChange = (text) => {
    setSearchTerm(text);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.contentContainer}>
        {isLoading ? (
          <Text style={styles.loadingText}>Loading order details...</Text>
        ) : (
          <>
            <Text style={styles.title}>Track Your Order</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Enter Order ID"
              value={searchTerm}
              onChangeText={handleSearchChange}
              editable={!orderId} // Disable input if orderId is provided
            />
            <TouchableOpacity
              style={styles.fetchButton}
              onPress={fetchOrderDetails}
              disabled={isLoading}
            >
              <Text style={styles.buttonText}>Fetch Details</Text>
            </TouchableOpacity>
            {orderDetails && (
              <>
                <View style={{ alignItems: 'flex-start', }}>
                  <View style={styles.orderDetailsContainer}>
                    <Text style={styles.orderDetailLabel}>Order ID:</Text>
                    <Text style={styles.orderDetailValue}>{orderDetails._id}</Text>
                  </View>
                  <View style={styles.orderDetailsContainer}>
                    <Text style={styles.orderDetailLabel}>Contact Number:</Text>
                    <Text style={styles.orderDetailValue}>{orderDetails.contactNumber}</Text>
                  </View>
                  <View style={styles.orderDetailsContainer}>
                    <Text style={styles.orderDetailLabel}>Payment Method:</Text>
                    <Text style={styles.orderDetailValue}>{orderDetails.paymentMethod}</Text>
                  </View>
                  <View style={styles.orderDetailsContainer}>
                    <Text style={styles.orderDetailLabel}>Total Amount:</Text>
                    <Text style={styles.orderDetailValue}>Rs: {orderDetails.totalAmount.toFixed(2)}</Text>
                  </View>
                  <View style={styles.orderDetailsContainer}>
                    <Text style={styles.orderDetailLabel}>Is Paid:</Text>
                    <Text style={styles.orderDetailValue}>{orderDetails.isPaid ? 'Yes' : 'No'}</Text>
                  </View>
                  {orderDetails.isPaid && (
                    <View style={styles.orderDetailsContainer}>
                      <Text style={styles.orderDetailLabel}>Paid At:</Text>
                      <Text style={styles.orderDetailValue}>{new Date(orderDetails.paidAt).toLocaleString()}</Text>
                    </View>
                  )}
                  <View style={styles.orderDetailsContainer}>
                    <Text style={styles.orderDetailLabel}>Shipping Address:</Text>
                    <Text style={styles.orderDetailValue}>{orderDetails.shippingAddress.address}</Text>
                    <Text style={styles.orderDetailValue}>
                      {orderDetails.shippingAddress.city}, {orderDetails.shippingAddress.province}, {orderDetails.shippingAddress.postalCode}
                    </Text>
                    <Text style={styles.orderDetailValue}>{orderDetails.shippingAddress.country}</Text>
                  </View>
                </View>
              </>
            )}
            {orderDetails === null && (
              <Text style={styles.errorMessage}>Error fetching order details.</Text>
            )}
          </>
        )}
      </View>
    </ScrollView>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  contentContainer: {
    alignItems: 'center',
    flex: 1,
    padding: 10,
    backgroundColor: 'white'
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  searchInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    marginBottom: 15,
    width: '80%',
  },
  orderDetailsContainer: {
    marginBottom: 10,
    textAlign: 'left'
  },
  orderDetailLabel: {
    fontWeight: 'bold',
  },
  orderDetailValue: {
    marginLeft: 5,
  },
  loadingText: {
    fontSize: 16,
  },
  errorMessage: {
    fontSize: 16,
    color: 'red',
  },
  fetchButton: {
    backgroundColor: '#4CAF50', // Green color
    borderRadius: 5,
    padding: 10,
    margin: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});

export default OrderScreen;