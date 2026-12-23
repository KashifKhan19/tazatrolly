import React from 'react';

const OrderSection = ({ orders }) => {
  return (
    <section className="orders-section">
      <h2>Order History</h2>
      {orders.length > 0 ? (
        <ul>
          {orders.map(order => (
            <li key={order._id}>
              <p>Order ID: {order._id}</p>
              <p>Date: {new Date(order.createdAt).toLocaleDateString()}</p>
              {/* Add more order details here */}
            </li>
          ))}
        </ul>
      ) : (
        <p>No orders found.</p>
      )}
    </section>
  );
};

export default OrderSection;
