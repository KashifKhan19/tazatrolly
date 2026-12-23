import React from 'react';
import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import 'typeface-poppins';

import NavBar from './components/navbar/NavBar';
import Footer from './components/Footer/Footer';
import SignIn from './pages/signIn/SignIn';
import Register from './pages/Register/Register';
import Cart from './pages/cart/Cart';
import ProductDetails from './pages/productDetails/ProductDetails';
import ForgotPassword from './pages/ForgotPassword/ForgotPassword';
import ResetPassword from './pages/ResetPassword/ResetPassword';
import Home from './pages/home/Home';
import AboutUs from './pages/AboutUs';
import OurStory from './pages/OurStory';
import ContactUs from './pages/ContactUs';
import FAQs from './pages/FAQs';
import Shipping from './pages/Shipping';
import Returns from './pages/Returns';
import MyAccount from './pages/MyAccount/MyAccount';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import CookiePolicy from './pages/CookiePolicy';
import Accessibility from './pages/Accessibility';
import PrivateRoute from './components/PrivateRoute';
import CheckoutPage from './pages/Checkout-cart/Checkout-Cart';
import OrderStatus from './pages/OrderStatus/OrderStatus';
import CategoryProducts from './pages/CategoryProducts/CategoryProducts';
import Loader from './loader/Loader';
import './App.css';


const App = () => {
  const location = useLocation();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Show loader on route change
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 1000); // Simulate loading
    return () => clearTimeout(timer); // Cleanup on component unmount
  }, [location.pathname]);

  const noNavAndFooterPaths = [
    '/signin',
    '/register',
    '/forgotpassword',
    '/passwordreset',
    '/checkout',
    '/checkout-page',
    '/account',
    '/cart',
    '/checkout-page',
    '/checkout'
  ];

  const hideNavAndFooter = noNavAndFooterPaths.includes(location.pathname);

  return (
    <div className="app">
      {loading && <Loader />}
      {!hideNavAndFooter && <NavBar />}
      
      <div className="content">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgotpassword" element={<ForgotPassword />} />
          <Route path="/passwordreset/:token" element={<ResetPassword />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/story" element={<OurStory />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/faq" element={<FAQs />} />
          <Route path="/shipping" element={<Shipping />} />
          <Route path="/returns" element={<Returns />} />
          <Route path="/checkout-page/" element={<CheckoutPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/cookie-policy" element={<CookiePolicy />} />
          <Route path="/accessibility" element={<Accessibility />} />
          <Route path="/OrderStatus" element={<OrderStatus />} />
          <Route path="/category/:id" element={<CategoryProducts />} />

          {/* Private Routes */}
          <Route path="/account" element={<PrivateRoute><MyAccount /></PrivateRoute>} />
        </Routes>
      </div>
      {!hideNavAndFooter && <Footer />}
    </div>
  );
};

const MainApp = () => {
  return (
    <Router>
      <App />
    </Router>
  );
};

export default MainApp;
