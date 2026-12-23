import React, { useState, useEffect } from "react";
import axios from "axios";
import "./CheckoutPage.css";

const CheckoutPage = () => {
  const defaultOrderDetails = {
    fullName: "",
    billingAddress: "",
    city: "",
    province: "",
    zipcode: "",
    country: "Pakistan",
    phone: "",
    email: "",
  };

  const [cartItems, setCartItems] = useState([]);
  const [cartTotal, setCartTotal] = useState(0);
  const [orderDetails, setOrderDetails] = useState(defaultOrderDetails);
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [token, setToken] = useState(null);
  const [product, setProduct] = useState(null);
  const [isGuest, setIsGuest] = useState(false);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [total, setTotal] = useState(0);


  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        setToken(token);

        if (token) {
          const userResponse = await axios.get(`${process.env.REACT_APP_API_URL}/users/me`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          const userData = userResponse.data.data;
          setOrderDetails(prev => ({
            ...prev,
            fullName: userData.name || "",
            billingAddress: userData.address || "",
            city: userData.city || "",
            province: userData.province || "",
            zipcode: userData.postalCode || "",
            country: userData.country || "Pakistan",
            phone: userData.phone || "",
            email: userData.email || "",
          }));

          const cartResponse = await axios.get(`${process.env.REACT_APP_API_URL}/cart/`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          setCartItems(cartResponse.data.cart.items || []);
          setCartTotal(cartResponse.data.cart.cartTotal || 0);
        } else {
          setIsGuest(true);
          const savedCart = JSON.parse(localStorage.getItem("guestCart")) || [];
          setCartTotal(savedCart.cartTotal);
          setCartItems(savedCart);
        }
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
 
  }, []);

  useEffect(() => {
    const calculateTotal = () => {
      const newTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
      setTotal(newTotal);
    };
  
    calculateTotal();
  }, [cartItems]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setOrderDetails(prev => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    const requiredFields = ["fullName", "billingAddress", "city", "province", "zipcode", "country", "phone"];
    for (let field of requiredFields) {
      if (!orderDetails[field]) {
        return `${field} is required.`;
      }
    }
    if (!/^\S+@\S+\.\S+$/.test(orderDetails.email)) {
      return "Invalid email address.";
    }
    if (!/^\d{10,15}$/.test(orderDetails.phone)) {
      return "Invalid phone number.";
    }
    return null;
  };

  const handlePlaceOrder = async () => {
    if (isPlacingOrder) return;
    setIsPlacingOrder(true);

    const validationError = validateForm();
    if (validationError) {
      alert(validationError);
      setIsPlacingOrder(false);
      return;
    }

    try {
      const orderPayload = {
        items: cartItems,
        totalAmount: isGuest ? total : cartTotal,
        paymentMethod,
        shippingAddress: {
          address: orderDetails.billingAddress,
          city: orderDetails.city,
          province: orderDetails.province,
          postalCode: orderDetails.zipcode,
          country: orderDetails.country,
        },
        contactNumber: orderDetails.phone,
        guestInfo: isGuest ? { name: orderDetails.fullName, email: orderDetails.email } : null,
      };
      const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};
      const response = await axios.post(`${process.env.REACT_APP_API_URL}/order/place`, orderPayload, config);

      if (response.data.success) {
        alert("Order placed successfully!");
        // navigate("/order-confirmation");
        setCartItems([]);
        setCartTotal(0);
        localStorage.removeItem("guestCart");
        setTotal(0)
        setOrderDetails(defaultOrderDetails);
        if(!token){
          return;
        }

        await axios.delete(`${process.env.REACT_APP_API_URL}/cart/clear`, config);
      } else {
        alert("Failed to place order.");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Failed to place the order.");
    } finally {
      setIsPlacingOrder(false);
    }
  };

  if (loading) return <div className="loading-message">Loading...</div>;
  if (error) return <div className="error-message">{error}</div>;



  return (
    <div className="checkout-page">
      <div className="order-summary">
        <h2>Your Order</h2>
        {!product &&
          <ul>
            {cartItems.map((item) => (
              <li key={item.productId} className="order-item">
                <img src={item.images} alt={item.productTitle} />
                <div>
                  <p>{item.productTitle}</p>
                  <p>Quantity: {item.quantity}</p>
                  <p>Price: Rs {item.price}</p>
                </div>
              </li>
            ))}
          </ul>
        }
        <div className="price-summary">
          {/* <p>Total: Rs {product.quantity} {product.price}</p> */}
          {/* <p>Tax (15%): Rs {(cartTotal * 0.15).toFixed(2)}</p> */}
          <p>
            <strong>Free Delivery</strong>
          </p>
          <p>
            <strong>Total:</strong> Rs {total}
          </p>
        </div>
      </div>

      <div className="payment-form">
        <h2>Billing Information</h2>
        <form>
          <input
            type="text"
            name="fullName"
            placeholder="Full name"
            value={orderDetails.fullName}
            onChange={handleInputChange}
            required
          />
          <input
            type="text"
            name="billingAddress"
            placeholder="Billing address"
            value={orderDetails.billingAddress}
            onChange={handleInputChange}
            required
          />
          <input
            type="text"
            name="city"
            placeholder="City"
            value={orderDetails.city}
            onChange={handleInputChange}
            required
          />
          <input
            type="text"
            name="province"
            placeholder="Province"
            value={orderDetails.province}
            onChange={handleInputChange}
            required
          />
          <input
            type="text"
            name="zipcode"
            placeholder="Zipcode"
            value={orderDetails.zipcode}
            onChange={handleInputChange}
            required
          />
          <input
            type="text"
            name="country"
            placeholder="Country"
            value={orderDetails.country}
            onChange={handleInputChange}
            required
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone number"
            value={orderDetails.phone}
            onChange={handleInputChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={orderDetails.email}
            onChange={handleInputChange}
            required
          />

          <div className="payment-method">
            <h3>Payment Method</h3>
            <label>
              <h4>
                Cash on Delivery
              </h4>
              <input
                type="radio"
                name="paymentMethod"
                value="COD"
                checked={paymentMethod === "COD"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
            </label>
          </div>
          <button class="button-34" onClick={handlePlaceOrder} disabled={isPlacingOrder}>
            {isPlacingOrder ? "Placing Order..." : "Place Order"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CheckoutPage;
