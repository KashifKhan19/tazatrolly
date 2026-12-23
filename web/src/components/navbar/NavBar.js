import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FaUser, FaBars ,FaShoppingCart } from 'react-icons/fa';
import './NavBar.css';
import CategoryList from './CategoryList';
import Drawer from './Drawer';
import logo from '../../assets/Logo.svg';

const NavBar = () => {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [token, setToken] = useState(0);

  useEffect(() => {

    const gettoken = localStorage.getItem('token');
      setToken(gettoken)
      if (gettoken) {
        setIsLoggedIn(true);
      } else {
        setIsLoggedIn(false);
      }

    const fetchCartCount = async () => {
      if (!token) {
        const guestCart = JSON.parse(localStorage.getItem('guestCart')) || [];

        setCartCount(guestCart.length);
        return;
      }
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${process.env.REACT_APP_API_URL}/cart`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setCartCount(response.data.totalItems);
      } catch (error) {
        console.error("Error fetching cart data:", error);
      }
    };

    const fetchCategories = async () => {
      
      try {
        const response = await axios.get(`${process.env.REACT_APP_API_URL}/category`);
        if (response.data && response.data.success) {
          setCategories(response.data.data);
        } else {
          console.error('Error fetching categories:', response.data.message);
        }
      } catch (error) {
        console.error('There was an error fetching the categories!', error);
      }
    };
    const fetchProducts = async () => {
      try {
        const response = await axios.get(`${process.env.REACT_APP_API_URL}/products`);
        if (response.data && response.data.success) {
          setProducts(response.data.data);
        } else {
          console.error('Error fetching products:', response.data.message);
        }
      } catch (error) {
        console.error('There was an error fetching the products!', error);
      }
    };



    fetchCartCount();
    fetchCategories();
    fetchProducts();

    const interval = setInterval(() => {
      fetchCartCount();
    }, 5000); // Fetch every 5 seconds (adjust as needed)

    return () => clearInterval(interval);
  }, []);

  const handleSearchChange = (event) => {
    const value = event.target.value;
    setSearchTerm(value);
    if (value) {
      const filteredResults = products.filter(product =>
        product.name.toLowerCase().includes(value.toLowerCase())
      );
      setSearchResults(filteredResults);
    } else {
      setSearchResults([]);
    }
  };

  const toggleDrawer = () => {
    setDrawerOpen(!drawerOpen);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    return;
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <Link to="/">
          <img src={logo} alt="Logo" style={{ width: '150px', height: '100px', objectFit: 'cover',}} />
          </Link>
        </div>
        <form className="search-bar" onSubmit={(e) => e.preventDefault()}>
          <input
            type="text"
            placeholder="Search for products..."
            value={searchTerm}
            onChange={handleSearchChange}
          />
        </form>
        <div className="navbar-actions">

          {isLoggedIn ? (
            <>
              <div className='login-div'>
                <div className="profile-dropdown">
                  <button className="nav-link">
                    <FaUser />
                  </button>
                  <div className="dropdown-content">
                    <Link to="/account">Account</Link>
                    <Link to="/OrderStatus">Track Order</Link>
                    <button className="nav-link" onClick={handleLogout}>Logout</button>
                  </div>
                </div>

                <Link to="/cart" className="cart-icon">
                  <FaShoppingCart />
                  {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                </Link>

              </div>
            </>
          ) : (
            <>
              <div className='login-div'>
                <div className='nav-div'>
                  <Link to="/signin" className="nav-link">
                    Sign In
                  </Link>

                </div>
                <Link to="/cart" className="cart-icon">
                  <FaShoppingCart />
                  {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                </Link>
              </div>
            </>
          )}

        </div>
      </div>
      {searchResults.length > 0 && (
        <div className="search-results">
          {searchResults.map((product, index) => (
            <Link to={`/product/${product._id}`} key={index} className="search-result-item">
              <img src={product.images[0]} alt={product.name} className="search-result-image" />
              {product.name}
            </Link>
          ))}
        </div>
      )}
      <div className="categories-section">
        <CategoryList categories={categories} />
      </div>
      {!drawerOpen &&
        <div className="hamburger-menu" onClick={toggleDrawer}>
          <FaBars />

          <Link to="/cart" className="cart-icon">
            <FaShoppingCart />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
        </div>}
      <Drawer open={drawerOpen}
        setDrawerOpen={setDrawerOpen}
        categories={categories}
        isLoggedIn={isLoggedIn}
      />
    </nav>
  );
};

export default NavBar;
