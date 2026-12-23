import React from 'react';
import { Link } from 'react-router-dom';
import './AccountSidebar.css';

const AccountSidebar = () => {
  return (
    <aside className="account-sidebar">
      <ul>
        <li><a href="#profile">Profile</a></li>
        <li><a href="#orders">Orders</a></li>
        <li><a href="#reviews">Reviews</a></li>
        <li><a href="#wishlist">Wishlist</a></li>
        <li><a href="#cart">Cart</a></li>
      </ul>
    </aside>
  );
};

export default AccountSidebar;
