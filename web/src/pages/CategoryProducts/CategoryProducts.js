import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../../components/productCard/ProductCard';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTh, faList } from '@fortawesome/free-solid-svg-icons';
import './CategoryProducts.css'; // Add CSS file for styling

const CategoryProducts = () => {
  const { id } = useParams();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categoryName, setCategoryName] = useState('');
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('grid');
  const [priceRange, setPriceRange] = useState(1000000);
  const [rating, setRating] = useState(null);

  useEffect(() => {
    const fetchCategoryProducts = async () => {
      try {
        const response = await axios.get(`${process.env.REACT_APP_API_URL}/category/${id}/products`);
        const fetchedProducts = response.data.data.products || [];
        setProducts(fetchedProducts);
        setFilteredProducts(fetchedProducts);
        setCategoryName(response.data.data.category.name || '');
        setLoading(false);
      } catch (error) {
        console.error('Error fetching category products:', error);
        setLoading(false);
      }
    };
    fetchCategoryProducts();
  }, [id]);

  useEffect(() => {
    let filtered = [...products];
    if (priceRange) {
      filtered = filtered.filter((product) => product.price <= priceRange);
    }
    if (rating) {
      filtered = filtered.filter((product) => product.rating >= rating);
    }
    setFilteredProducts(filtered);
  }, [priceRange, rating, products]);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="category-products">
      <h1>All {categoryName.toUpperCase()}S</h1>
      <div className="parent">
        <div className="filters">
          <div className="filter-by-price">
            <h3>Filter by Price</h3>
            <input
              type="range"
              min="100"
              max="1000000"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
            />
            <p>Up to: Rs: {priceRange}</p>
          </div>
          <div className="filter-by-rating">
            <h3>Filter by Rating</h3>
            {[5, 4, 3, 2, 1].map((star) => (
              <div key={star}>
                <input
                  type="radio"
                  name="rating"
                  value={star}
                  checked={rating === star}
                  onChange={() => setRating(star)}
                />
                {star} Stars
              </div>
            ))}
            <button onClick={() => setRating(null)}>Clear Rating</button>
          </div>
        </div>
        <div className="view-products">
          <div className="view-options">
            <button
              onClick={() => setView('grid')}
              className={view === 'grid' ? 'selected' : ''}
              aria-label="Grid View"
            >
              <FontAwesomeIcon icon={faTh} />
            </button>
            <button
              onClick={() => setView('list')}
              className={view === 'list' ? 'selected' : ''}
              aria-label="List View"
            >
              <FontAwesomeIcon icon={faList} />
            </button>
          </div>
          <div className={`product-${view}`}>
            {filteredProducts.map((product) => (
              <div className={`product-card ${view}`} key={product._id}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryProducts;
