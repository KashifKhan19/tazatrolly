// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import axios from "axios";
// import { FaUser, FaAngleDown, FaBars } from "react-icons/fa";
// import "./CategoryList.css";

// const CategoryList = ({ categories }) => {
//   const dropdown1 = [
//     "Fresh & Chilled Food",
//     "Food Cupboard",
//     "Bakery",
//     "Frozen Food",
//     "Dietary, Lifestyle & World Foods",
//     "Soft Drinks, Tea & Coffee",
//     "Beer, Wine & Spirits",
//     "Health, Beauty & Personal Care",
//     "Baby, Parent & Kids",
//     "Home Care & Cleaning",
//     "Pets, Home & Garden",
//     "Occasions & Entertaining",
//     "Clothing & Accessories",
//   ];

//   return (
//     <div className="categories-section">
//       <div className="categories-dropdown">
//         {/* Categories Dropdown */}
//         <div className="dropdown-container">
//           <button className="dropdown-button">
//             Categories
//             <FaAngleDown />
//           </button>
//           <div className="dropdown-content">
//             {categories.map((category, index) => (
//               <Link
//                 to={`/category/${category.id}`}
//                 key={index}
//                 className="dropdown-item"
//               >
//                 <img
//                   src={category.images}
//                   alt={category.name}
//                   className="category-icon"
//                 />
//                 {category.name.toUpperCase()}
//               </Link>
//             ))}
//           </div>
//         </div>

//         <span className="vLine" />

//         {/* Hover Menu */}
//         <div className="dropdown-container">
//           <button className="dropdown-button">
//             Browse
//             <FaAngleDown />
//           </button>
//           <div className="hover-menu-container">
//             <ul className="hover-menu">
//               {dropdown1.map((item, index) => (
//                 <li key={index} className="menu-item">
//                   {item}
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>

//         <span className="vLine" />

//         <button className="dropdown-button" onClick={() => window.location.href = '/account'}>
//           Favourites
//         </button>
//       </div>
//     </div>
//   );
// };

// export default CategoryList;
import React from 'react';
import { Link } from 'react-router-dom';
import { FaUser, FaAngleDown, FaBars } from 'react-icons/fa';

import './CategoryList.css';

const CategoryList = ({ categories }) => {
  return (
    <div className="categories-section">
      {/* Categories Dropdown */}
      <div className="categories-dropdown">
        <button className="dropdown-button">
          <FaBars />
          ALL CATEGORIES
          <FaAngleDown />
        </button>
        <div className="dropdown-content">
          {categories.map((category, index) => (
            <Link to={`/category/${category.id}`} key={index} className="dropdown-item">
              <img src={category.images} alt={category.name} className="category-icon" />
              {category.name.toUpperCase()}
            </Link>
          ))}
        </div>
      </div>

      {/* Top Categories (Horizontal Row) */}
      <div className="top-categories">
        {categories.slice(0, 7).map((category, index) => (
          <Link to={`/category/${category.id}`} key={index} className="nav-link">
            <img src={category.images} alt={category.name.toUpperCase()} className="category-icon" />
            {category.name.toUpperCase()}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CategoryList;