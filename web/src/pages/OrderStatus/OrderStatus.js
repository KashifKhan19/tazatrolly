import React, { useState } from 'react';
import axios from 'axios';
import './OrderStatus.css';

const OrderStatus = () => {
  const [orderId, setOrderId] = useState('');
  const [orderDetails, setOrderDetails] = useState(null);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    setOrderId(e.target.value);
  };

  const handleSearch = async () => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_API_URL}/order/order-status/${orderId}`);
      if (response.data.success) {
        setOrderDetails(response.data.order);
        setError('');
      }
    } catch (err) {
      setError('Order not found. Please check the order ID and try again.');
      setOrderDetails(null);
    }
  };

  return (
    <div className="order-status-page">
      <h1>Track Your Order</h1>
      <div className="order-search">
        <input
          type="text"
          value={orderId}
          onChange={handleInputChange}
          placeholder="Enter your order ID"
        />
        <button onClick={handleSearch}>Search</button>
      </div>
      {error && <p className="error-message">{error}</p>}
      {orderDetails && (
        <div className="order-details">
          <h2>Order Details</h2>
          <p><strong>Order ID:</strong> {orderDetails._id}</p>
          <p><strong>Contact Number:</strong> {orderDetails.contactNumber}</p>
          <p><strong>Payment Method:</strong> {orderDetails.paymentMethod}</p>
          <p><strong>Total Amount:</strong> Rs. {orderDetails.totalAmount}</p>
          <p><strong>Is Paid:</strong> {orderDetails.isPaid ? 'Yes' : 'No'}</p>
          {orderDetails.isPaid && <p><strong>Paid At:</strong> {new Date(orderDetails.paidAt).toLocaleString()}</p>}
          <p><strong>Is Delivered:</strong> {orderDetails.isDelivered ? 'Yes' : 'No'}</p>
          {orderDetails.isDelivered && <p><strong>Delivered At:</strong> {new Date(orderDetails.deliveredAt).toLocaleString()}</p>}
          <h3>Shipping Address</h3>
          <p>{orderDetails.shippingAddress.address}</p>
          <p>{orderDetails.shippingAddress.city}, {orderDetails.shippingAddress.province}, {orderDetails.shippingAddress.postalCode}</p>
          <p>{orderDetails.shippingAddress.country}</p>
        </div>
      )}
    </div>
  );
};

export default OrderStatus;
