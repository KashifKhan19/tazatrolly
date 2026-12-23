import React, { useState,useEffect } from 'react';
import ReactStars from 'react-rating-stars-component';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './ProductReviews.css';

const ProductReviews = ({ reviews, id, isLoggedIn, setProduct, productId}) => {
  const [rating, setRating] = useState(0);
    const [userInfo, setUserInfo] = useState({});
    const [review, setReview] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    
    const fetchUserData = async () => {
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };

            const userInfoResponse = await axios.get(`${process.env.REACT_APP_API_URL}/users/me?timestamp=${Date.now()}`, config);
            console.log(userInfoResponse.data.data.id);

            setUserInfo(userInfoResponse.data.data);

        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    fetchUserData();
}, []);

  const handleSubmitReview = async (event) => {
    event.preventDefault();
    if (!isLoggedIn) {
      navigate('/signin');
      return;
    }
console.log("asd",productId)
    try {
      await axios.post(
        `${process.env.REACT_APP_API_URL}/users/${userInfo.id}/review`,
        { userName: userInfo.name, comment: review, rating:rating, productId:productId  },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );

      alert('Review submitted!');
      setRating(0);
      setReview('');

      // Fetch updated product details
      const response = await axios.get(`${process.env.REACT_APP_API_URL}/products/${id}/related`);
      if (response.data && response.data.success) {
        setProduct(response.data.data.product); // Refresh product details
      }
    } catch (error) {
      console.error('Error submitting the review', error);
    }
  };

  return (
    <div className="product-reviews">
      <h2>Customer Questions & Reviews</h2>
      <div className="reviews-list">
        {reviews.map((review, index) => (
          <div key={index} className="review">
            <p className="review-user">
              <strong>{review.userName}</strong> <span className="review-date">{review.date}</span>
            </p>
            <div className="review-rating">
              <span className="stars">
                {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
              </span>
            </div>
            <p className="review-text">{review.comment}</p>
            <hr />
          </div>
        ))}
      </div>

      <form className="review-form" onSubmit={handleSubmitReview}>
        <h2>Add a Review</h2>
        <div className="form-group">
          <label htmlFor="rating">Rating</label>
          <ReactStars
            count={5}
            onChange={(newRating) => setRating(newRating)}
            size={24}
            activeColor="#ffd700"
            value={rating}
          />
        </div>
        <div className="form-group">
          <label htmlFor="review">Review</label>
          <textarea
            id="review"
            value={review}
            onChange={(e) => setReview(e.target.value)}
            required
          ></textarea>
        </div>
        <button type="submit" className="btn btn-submit-review">Submit Review</button>
      </form>
    </div>
  );
};

export default ProductReviews;
