import React from 'react';

const WishlistSection = ({ products, handleRemoveFromWishlist, handleClearWishlist }) => {
  return (
    <section className="wishlist-section">
      <h2>Wishlist</h2>
      {products.length > 0 ? (
        <>
          <ul>
            {products.map(product => (
              <li key={product._id} className="wishlist-item">
                <img
                  src={product.image}
                  alt={product.name}
                  className="wishlist-item-image"
                />
                <div className="wishlist-item-details">
                  <p><strong>Name: {product.name}</strong></p>
                  <p>{product.description}</p>
                  <p>Rs: {product.price.toFixed(2)}</p>
                </div>
                <button
                  onClick={() => handleRemoveFromWishlist(product._id)}
                  className="remove-button"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <button
            onClick={handleClearWishlist}
            className="clear-wishlist-button"
          >
            Clear Wishlist
          </button>
        </>
      ) : (
        <p>No items in wishlist.</p>
      )}
    </section>
  );
};

export default WishlistSection;
