import React, { useState, useEffect } from 'react';
import { FaCartPlus, } from 'react-icons/fa';
import { Link } from "react-router-dom";
import "./ProductCard.css"; // Import the CSS file for styling
import axios from 'axios';

const ProductCard = ({ product }) => {
    const [selectedImage, setSelectedImage] = useState(product.images[0]);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        const checkLoginStatus = () => {
            const token = localStorage.getItem('token');
            setIsLoggedIn(!!token);
        };
        checkLoginStatus();
    }, [product._id]);


    const handleAddToCart = async () => {
        if (!isLoggedIn) {
            const cartItem = {
                productTitle: product.name,
                price: product.price,
                productId: product._id,
                quantity: 1,
                images: [selectedImage],
            };

            // Retrieve the existing cart from localStorage or initialize it
            const existingCart = JSON.parse(localStorage.getItem('guestCart')) || [];

            // Check if the product is already in the cart
            const itemIndex = existingCart.findIndex(
                (item) => item.productId === cartItem.productId
            );

            if (itemIndex !== -1) {
                // Update the quantity if the product already exists in the cart
                existingCart[itemIndex].quantity += 1;
            } else {
                // Add the new product to the cart
                existingCart.push(cartItem);
            }

            // Save the updated cart back to localStorage
            localStorage.setItem('guestCart', JSON.stringify(existingCart));

           
            return;
        }
        try {
            await axios.post(
                `${process.env.REACT_APP_API_URL}/cart/add`,
                {
                    productTitle: product.name,
                    price: product.price,
                    quantity: 1,
                    productId: product._id,
                    images: [selectedImage],

                },
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`,
                    },
                }
            );
            alert('Product added to cart!');
        } catch (error) {
            console.error('There was an error adding the product to the cart!', error);
            alert('Failed to add product to cart!');
        }
    };

    return (

        <div className="card product-card">
            <Link
                to={`/product/${product._id}`}
                style={{ textDecoration: "none" }}
                key={product._id}
            >
                <img
                    src={product.images[0]}
                    alt={product.name}
                    className="card-img-top"
                />

                {/* Card Body */}
                <div className="card-body">
                    <h3 className="card-title">{product.name}</h3>

                    {/* Stock Status */}
                    <p
                        className="mb-2"
                        style={product.stock > 0 ? { color: 'green', fontSize: 16, paddingLeft: 10 } : { color: 'red', fontSize: 16 }}
                    >
                        {product.stock > 0 ? "In Stock" : "Out of Stock"}
                    </p>


                    {/* Rating */}
                    <div className="text-warning mb-2" style={{ color: '#ffc107', paddingLeft: 10, paddingBottom: 10 }}>
                        {"★".repeat(Math.round(product.rating)) +
                            "☆".repeat(5 - Math.round(product.rating))}
                    </div>

                    {/* Price */}
                    <div className="product-price">
                        {product.discount > 0 ? (
                            <>
                                <span className="original-price-cut">
                                    Rs: {product.price}
                                </span>
                                <span className="discounted-price">
                                    Rs:{" "}
                                    {(
                                        product.price - product.discount
                                    )}
                                </span>
                            </>
                        ) : (
                            <span className="discounted-price">
                                Rs: {product.price}
                            </span>
                        )}
                    </div >
                </div>
            </Link>

            <button className="actionbtn" onClick={handleAddToCart}>
                <FaCartPlus /> Add to Cart
            </button>
        </div>
    );
};

export default ProductCard;
