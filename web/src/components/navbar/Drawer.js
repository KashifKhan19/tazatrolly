import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { FaUser, fasignout } from 'react-icons/fa';
import './Drawer.css';
import logo from '../../assets/Logo.svg';

const Drawer = ({ open, setDrawerOpen, categories, isLoggedIn }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [products, setProducts] = useState([]);

  // Fetch products from the API
  useEffect(() => {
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
    fetchProducts();
  }, []);

  // Handle search input change and filter products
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

  const handleLogout = () => {
    localStorage.removeItem('token');
    return;
  };

  return (
    <div className={`drawer ${open ? 'open' : ''}`}>
      <div className="navbar-brand">
        <Link to="/">
          <img src={logo} alt="Logo" style={{ width: '100px', height: 'auto' }} />

        </Link>
        <button className="close-btn" onClick={() => setDrawerOpen(false)}>
          X
        </button>
      </div>
      <div className="drawer-content">
        {/* Search Bar */}
        <form className="search-bar" onSubmit={(e) => e.preventDefault()}>
          <input
            type="text"
            placeholder="Search for products..."
            value={searchTerm}
            onChange={handleSearchChange}
          />
        </form>

        {/* Search Results Dropdown */}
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
        <h3>Categories</h3>
        {/* Category List */}
        {categories.map((category, index) => (
          <Link to={`/category/${category.name.toUpperCase()}`} key={index} className="drawer-item">
            <img src={category.images} alt={category.name} className="category-icon" />
            {category.name}
          </Link>
        ))}
      </div>

      {isLoggedIn ? (
        <div className="navbar-btns" onClick={handleLogout}>
          <fasignout /> Logout
        </div>

      ) : (
        <>
          <div className="navbar-btns">
            <Link to="/signin" className="nav-link">
              <FaUser /> Sign In
            </Link>
          </div >
        </>
      )}
    </div >
  );
};

export default Drawer;
