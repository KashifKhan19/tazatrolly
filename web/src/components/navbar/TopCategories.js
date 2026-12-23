import React from 'react';
import { Link } from 'react-router-dom';
import './TopCategories.css';

const TopCategories = ({ categories }) => {
  return (
    <div className="top-categories">
      {categories.slice(0, 5).map((category, index) => (
        <Link to={`/category/${category.name.toLowerCase()}`} key={index} className="nav-link">
          <img src={category.images} alt={category.name} className="category-icon" />
          {category.name}
        </Link>
      ))}
    </div>
  );
};

export default TopCategories;
