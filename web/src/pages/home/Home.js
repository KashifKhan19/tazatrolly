import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Home.css';
import ProductCard from '../../components/productCard/ProductCard';

import banner1 from '../../assets/Banner1.png';
import banner2 from '../../assets/Banner2.png';
import banner3 from '../../assets/Banner3.png';
import banner4 from '../../assets/Banner4.png';
import vbanner1 from '../../assets/Vertical Breakfast.png';
import vbanner2 from '../../assets/Vertical grocery.png';

const banners = [
  { id: 1, content: banner1 },
  { id: 2, content: banner2 },
  { id: 3, content: banner3 },
  { id: 4, content: banner4 }

]

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % banners.length);
    }, 3000); // Change slide every 3 seconds 
    return () => clearInterval(interval);
  }, [currentIndex]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(`${process.env.REACT_APP_API_URL}/products`);
        const products = response.data.data;

        const featuredProducts = products.slice(3, 20);

        setProducts(products);
        setFeaturedProducts(featuredProducts);
      } catch (error) {
        console.error('Failed to fetch products', error);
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

    fetchProducts();
    fetchCategories();
  }, []);

  const handleCategoryClick = (categoryId) => {
    navigate(`/category/${categoryId}`);
  };

  const filteredProducts = products
    .sort((a, b) => b.rating - a.rating) // Sort by rating in descending order
    .slice(0, 8); // Get the top 8 products

  const filterNewProducts = () => {
    const currentDate = new Date();
    return products.filter((product) => {
      const createdDate = new Date(product.createdAt);
      // Check if the product was created in the last 7 days
      const timeDifference = currentDate - createdDate; // Difference in milliseconds
      const daysDifference = timeDifference / (1000 * 3600 * 24); // Convert to days
      return daysDifference <= 1000; // Only show products created within the last 7 days
    })
      .slice(0, 10);
  };

  const newProducts = filterNewProducts();

  return (
    <div className='home'>
      <div className='hotizontal-banners'>
        <div className={`banner `}>
          {/* {banners[currentIndex].content}  */}
          <img src={banners[currentIndex].content} alt="Top Banner" />
        </div>
      </div>

      <div className='featured-categories'>
        <h4>FEATURED CATEGORIES</h4>
        <div className="categories-container">
          {categories.map((category, index) => (
            <div className="category" key={index} onClick={() => handleCategoryClick(category._id)}>
              <img src={category.images} alt={category.name} />
              <p>{category.name.toUpperCase()}</p>
            </div>
          ))}
        </div>
      </div>


      <div className='home-content'>
        <div className='vertical-banners'>
          <img src={vbanner1} alt="Top Banner" />
          <img src={vbanner2} alt="Top Banner" />

        </div>
        <div className='products-by-categpries'>
          <div className='p-by-c-header'>
            <div className='parts'>
              <h4>
                POPULAR PRODUCTS
              </h4>
              <p>Do not miss the current offers until the end of March.</p>
            </div>
          </div>
          <div className="products-container d-flex flex-wrap justify-content-center gap-4">
            {filteredProducts.map((product, index) => (
              <div
                key={product._id}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className="featured-products"> 
        <h4>NEW PRODUCTS</h4>
        <p>
          New products with updated stocks.
        </p>
        <div className="product-g">
          {newProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>

      <section className="featured-products"> 
      <h4>Featured Products</h4>
      <p>Do not miss the current offers until the end of March.</p>
        <div className="product-g">
          {featuredProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
