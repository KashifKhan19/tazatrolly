import React from 'react';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import './RelatedProductCard.css';

const RelatedProductCard = ({ product }) => {
    const navigate = useNavigate();

    const handleCardClick = () => {
        navigate(`/product/${product._id}`);
    };

    return (
        <div className="related-product-card" onClick={handleCardClick}>
            <img
                src={product.images?.[0] || '/placeholder.png'} // Fallback to placeholder image
                alt={product.name || 'Product'}
                className="related-product-image"
            />
            <div className="related-product-info">
                <h3>{product.name || 'Unnamed Product'}</h3>
                <p>Rs. {product.price || 'N/A'}</p>
                <p>Rating: {product.rating?.toFixed(1) || '0.0'}</p>
            </div>
        </div>
    );
};

RelatedProductCard.propTypes = {
    product: PropTypes.shape({
        _id: PropTypes.string.isRequired,
        name: PropTypes.string,
        price: PropTypes.number,
        images: PropTypes.arrayOf(PropTypes.string),
        rating: PropTypes.number,
    }).isRequired,
};

export default RelatedProductCard;
