import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './MyAccount.css';
import ProfileSection from './ProfileSection';
import OrderSection from './OrdersSection';
import WishlistSection from './WishlistSection';

const MyAccount = () => {
    const [userInfo, setUserInfo] = useState({});
    const [orders, setOrders] = useState([]);
    const [wishlist, setWishlist] = useState([]);
    const [editing, setEditing] = useState(false);
    const [passwordChange, setPasswordChange] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const token = localStorage.getItem('token');
                const config = { headers: { Authorization: `Bearer ${token}` } };

                const userInfoResponse = await axios.get(`${process.env.REACT_APP_API_URL}/users/me?timestamp=${Date.now()}`, config);
                setUserInfo(userInfoResponse.data.data);

                const ordersResponse= await axios.get(`${process.env.REACT_APP_API_URL}/order`, config);
                setOrders(ordersResponse.data.orders);

                const wishlistResponse = await axios.get(`${process.env.REACT_APP_API_URL}/wishlist/`, config);
                setWishlist(wishlistResponse.data.wishlist || []);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        fetchData();
    }, []);

    const handleInputChange = (e) => {
        setUserInfo({ ...userInfo, [e.target.name]: e.target.value });
    };

    const handlePasswordChange = (e) => {
        setPasswordChange({ ...passwordChange, [e.target.name]: e.target.value });
    };

    const saveUserInfo = async () => {
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };
            const response = await axios.put(`${process.env.REACT_APP_API_URL}/users/${userInfo.id}`, userInfo, config);
            if (response.data.success) {
                alert('User information updated successfully');
            } else {
                alert('Failed to update user information');
            }
        } catch (error) {
            console.error('Error updating user information:', error);
            alert('Failed to update user information');
        }
    };

    const changePassword = async () => {
        if (passwordChange.newPassword !== passwordChange.confirmPassword) {
            alert('Passwords do not match');
            return;
        }
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };
            const response = await axios.put(`${process.env.REACT_APP_API_URL}/users/${userInfo.id}/password`, passwordChange, config);
            if (response.data.success) {
                alert('Password changed successfully');
            } else {
                alert('Failed to change password');
            }
        } catch (error) {
            console.error('Error changing password:', error);
            alert('Failed to change password');
        }
    };

    const handleRemoveFromWishlist = async (itemId) => {
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };
            const response = await axios.delete(`${process.env.REACT_APP_API_URL}/wishlist/remove/${itemId}`, config);
            if (response.data.success) {
                setWishlist(wishlist.filter(item => item._id !== itemId));
            } else {
                alert('Failed to remove item from wishlist');
            }
        } catch (error) {
            console.error('Error removing item from wishlist:', error);
            alert('Failed to remove item from wishlist');
        }
    };
    const handleClearWishlist = async (itemId) => {
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };
            const response = await axios.delete(`${process.env.REACT_APP_API_URL}/wishlist/clear`, config);
            setWishlist([]);

        } catch (error) {
            console.error('Error clearing wishlist:', error);
        }
    };
    const toggleEditing = () => {
        setEditing(!editing);
    };

    return (
        <div className="account-page">
            <header className="account-header">
                <h1>My Account</h1>
                <nav className="account-nav">
                    <Link to="/">Home</Link>
                    <Link to="/shop">Shop</Link>
                    <Link to="/cart">Cart</Link>
                </nav>
            </header>
            <div className="account-content">
                <aside className="account-sidebar">
                    <ul>
                        <li><Link to="#profile">Profile</Link></li>
                        <li><Link to="#orders">Orders</Link></li>
                        <li><Link to="#wishlist">Wishlist</Link></li>
                    </ul>
                </aside>
                <main className="account-main">
                    <ProfileSection
                        userInfo={userInfo}
                        handleInputChange={handleInputChange}
                        saveUserInfo={saveUserInfo}
                        changePassword={changePassword}
                        passwordChange={passwordChange}
                        handlePasswordChange={handlePasswordChange}
                        toggleEditing={toggleEditing}
                        editing={editing}
                    />
                    <OrderSection orders={orders} />
                    <WishlistSection products={wishlist} handleRemoveFromWishlist={handleRemoveFromWishlist} handleClearWishlist={handleClearWishlist} />
                </main>
            </div>
        </div>
    );
};

export default MyAccount;
