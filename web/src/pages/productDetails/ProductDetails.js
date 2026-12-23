import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { FaCartPlus, FaCreditCard, FaHeart } from 'react-icons/fa';
import ProductReviews from '../../components/productReviews/ProductReviews';
import ProductCard from '../../components/productCard/ProductCard';
import './ProductDetails.css';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [relatedProducts, setRelatedProducts] = useState([]);
    const [selectedImage, setSelectedImage] = useState(null);

    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [quantity, setQuantity] = useState(1);


    useEffect(() => {
        const fetchProductDetails = async () => {
            try {
                const response = await axios.get(`${process.env.REACT_APP_API_URL}/products/${id}/related`);
                if (response.data && response.data.success) {
                    setProduct(response.data.data.product);
                    console.log("asd", response.data.data.product)
                    setRelatedProducts(response.data.data.relatedProducts);
                    console.log(response.data.data.relatedProducts[0])
                    setSelectedImage(response.data.data.product.images[0]);
                }
            } catch (error) {
                console.error("There was an error fetching the product details!", error);
            }
        };

        const checkLoginStatus = () => {
            const token = localStorage.getItem('token');
            setIsLoggedIn(!!token);
        };

        fetchProductDetails();
        checkLoginStatus();
    }, [id]);

    const handleAddToCart = async () => {
        if (!isLoggedIn) {
            const cartItem = {
                productTitle: product.name,
                price: product.price,
                quantity: quantity,
                productId: product._id,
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
                existingCart[itemIndex].quantity += quantity;
            } else {
                // Add the new product to the cart
                existingCart.push(cartItem);
            }

            // Save the updated cart back to localStorage
            localStorage.setItem('guestCart', JSON.stringify(existingCart));

            alert('Product added to cart!');
            return;
        }
        try {
            await axios.post(
                `${process.env.REACT_APP_API_URL}/cart/add`,
                {
                    productTitle: product.name,
                    price: product.price,
                    quantity: quantity,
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

    if (!product) {
        return <p>Loading...</p>;
    }

    const handleIncrease = () => {
        if (quantity < 10) {
            const newQuantity = quantity + 1;
            setQuantity(newQuantity);
        }
    };

    const handleDecrease = () => {
        if (quantity > 1) {
            const newQuantity = quantity - 1;
            setQuantity(newQuantity);
        }
    };

    const handleAddToWishlist = async () => {
        if (!isLoggedIn) {
            alert("Please Login To Add to WishList");
            return;
        }
        try {
            await axios.post(
                `${process.env.REACT_APP_API_URL}/wishlist/add`,
                { productId: product._id },
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`,
                    },
                }
            );
            alert('Product added to wishlist!');
        } catch (error) {
            console.error('Error adding product to wishlist:', error);
        }
    };

    return (
        <div className="product-details">
            <div className="product-header">
                <div className="product-images">
                    <img src={selectedImage} alt={product.name} className="product-image-large" />
                    <div className="product-thumbnails">
                        {product.images.map((image, index) => (
                            <img
                                key={index}
                                src={image}
                                alt={product.name}
                                className={`product-thumbnail ${selectedImage === image ? 'active' : ''}`}
                                onClick={() => setSelectedImage(image)}
                            />
                        ))}
                    </div>
                </div>
                <div className="product-info">
                    <h1>{product.name}</h1>
                    <div className='brand-rating'>
                        <p className="product-brand">Brand: <span style={{ fontWeight: 'bold' }}>{product.brand}</span></p>
                        <p className="product-rating">
                            <span>
                                &nbsp;        &nbsp; &nbsp;
                            </span>
                            <span className="stars">
                                {'★'.repeat(Math.round(product.rating))}{'☆'.repeat(5 - Math.round(product.rating))} &nbsp;
                            </span>
                            {product.rating.toFixed(1)}{' '}
                        </p>
                    </div>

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
                    </div>
                    <p
                        className="mb-2"
                        style={product.stock > 0 ? { color: 'green', fontSize: 16, paddingTop: 5 } : { color: 'red', fontSize: 16 }}
                    >
                        {product.stock > 0 ? "In Stock" : "Out of Stock"}
                    </p>
                    <div className="product-actions">
                        <div className="quantity-selector">
                            <button
                                className="quantity-btn"
                                onClick={handleDecrease}
                                disabled={quantity <= 1}
                            >
                                -
                            </button>
                            <span className="quantity-display">{quantity}</span>
                            <button
                                className="quantity-btn"
                                onClick={handleIncrease}
                                disabled={quantity >= 10}
                            >
                                +
                            </button>
                            <span>
                                &nbsp;        &nbsp; &nbsp;
                            </span>
                        </div>
                        <button className="btn btn-add-cart" onClick={handleAddToCart}>
                            <FaCartPlus /> Add to Cart
                        </button>
                        <button className="btn btn-wishlist" onClick={handleAddToWishlist}>
                            <FaHeart /> Add to Wishlist
                        </button>
                    </div>
                    <div className='product-description'>
                        <h3>
                            About this item
                        </h3>
                        {product.description}
                    </div>
                </div>
            </div>

            <ProductReviews reviews={product.reviews} isLoggedIn={isLoggedIn} setProduct={product} productId={product._id} />

            <div className="related-products">
                <h2>Related Products</h2>
                <div className="related-products-list">
                    {relatedProducts.length > 0 ? (
                        relatedProducts.map((relatedProduct) => (
                            <ProductCard key={relatedProduct._id} product={relatedProduct} />
                        ))
                    ) : (
                        <p>No related products found.</p>
                    )}
                </div>
            </div>

        </div>
    );
};

export default ProductDetails;
