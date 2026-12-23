import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Cart.css";

const CartPage = () => {
  const [cart, setCart] = useState([]);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Load token and cart on mount
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    setToken(storedToken);

    if (!storedToken) {
      const storedCart = JSON.parse(localStorage.getItem("guestCart")) || [];
      setCart(storedCart);
      setLoading(false);
    }
  }, []);

  // Fetch cart for authenticated users
  useEffect(() => {
    if (token) {
      const fetchCart = async () => {
        try {
          const response = await axios.get(`${process.env.REACT_APP_API_URL}/cart/`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          setCart(response.data.cart || []);
        } catch (err) {
          setError(err.response?.data?.message || "Error fetching cart");
        } finally {
          setLoading(false);
        }
      };

      fetchCart();
    }
  }, [token]);

  const handleQuantityChange = (index, amount) => {
    const updatedCart = [...cart];
    updatedCart[index].quantity = Math.max(1, updatedCart[index].quantity + amount);
    setCart(updatedCart);

    if (!token) {
      localStorage.setItem("guestCart", JSON.stringify(updatedCart));
    }
  };

  const handleRemoveItem = async (index) => {
    if (!token) {
      const updatedCart = cart.filter((_, i) => i !== index);
      setCart(updatedCart);
      localStorage.setItem("guestCart", JSON.stringify(updatedCart));
    } else {
      try {
        const productId = cart[index].id; // Ensure product ID exists
        const response = await axios.delete(`${process.env.REACT_APP_API_URL}/cart/remove`, {
          data: { productId },
          headers: { Authorization: `Bearer ${token}` },
        });
        setCart(response.data.cart || []);
      } catch (err) {
        alert(err.response?.data?.message || "Error removing item");
      }
    }
  };

  const handleClearCart = async () => {
    if (!token) {
      setCart([]);
      localStorage.removeItem("guestCart");
      alert("Cart cleared!");
    } else {
      try {
        const response = await axios.delete(`${process.env.REACT_APP_API_URL}/cart/clear`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setCart(response.data.cart || []);
        alert("Cart cleared!");
      } catch (err) {
        alert(err.response?.data?.message || "Error clearing cart");
      }
    }
  };

  const handlePlaceOrder = () => {
    if (cart.length > 0) {
      navigate(`/checkout-page`);
    } else {
      alert("Your cart is empty!");
    }
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>
      <p>There are {cart.length} product(s) in your cart</p>

      <div className="cart-container">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Unit Price</th>
              <th>Quantity</th>
              <th>Subtotal</th>
              <th>Remove</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item, index) => (
              <tr key={item.id || index}>
                <td>
                  <div className="product-info">
                    <img src={item.images?.[0]} alt={item.productTitle} />
                    <span>{item.productTitle}</span>
                  </div>
                </td>
                <td>Rs {item.price}</td>
                <td>
                  <div className="quantity-control">
                    <button onClick={() => handleQuantityChange(index, -1)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => handleQuantityChange(index, 1)}>+</button>
                  </div>
                </td>
                <td>Rs {item.price * item.quantity}</td>
                <td>
                  <button onClick={() => handleRemoveItem(index)}>X</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="cart-summary">
          <h3>Cart Totals</h3>
          <p>
            <strong>Subtotal:</strong> Rs {calculateTotal()}
          </p>
          <p>
            <strong>Shipping:</strong> Free
          </p>
          <p>
            <strong>Total:</strong> Rs {calculateTotal()}
          </p>
          <button className="checkout-btn" onClick={handlePlaceOrder}>
            Checkout
          </button>
          <button className="clear-cart-btn" onClick={handleClearCart}>
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
