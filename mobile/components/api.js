import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Define the base URL for the API
const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://10.0.2.2:4000/api';


// Fetch products from the API
export const fetchProducts = async () => {
  try {
    const response = await axios.get(`${API_URL}/products`);
    const products = response.data.data;

    return products;
  } catch (error) {
    console.error('Failed to fetch products', error);
    throw error; 
  }
};

export const fetchCategories = async () => {
  try {
    const response = await axios.get(`${API_URL}/category`);
    if (response.data && response.data.success) {
      return response.data.data;
    } else {
      console.error('Error fetching categories:', response.data.message);
    }
  } catch (error) {
    console.error('There was an error fetching the categories!', error);
  }
};

export const addToCart = async (product, selectedImage, isLoggedIn) => {
  if (!isLoggedIn) {
    const cartItem = {
      productTitle: product.name,
      price: product.price,
      productId: product._id,
      quantity: 1,
      images: [selectedImage],
    };

    // Retrieve the existing cart from AsyncStorage or initialize it
    const existingCart = JSON.parse(await AsyncStorage.getItem('guestCart')) || [];

    // Check if the product is already in the cart
    const itemIndex = existingCart.findIndex((item) => item.productId === cartItem.productId);

    if (itemIndex !== -1) {
      // Update the quantity if the product already exists in the cart
      existingCart[itemIndex].quantity += 1;
    } else {
      // Add the new product to the cart
      existingCart.push(cartItem);
    }

    // Save the updated cart back to AsyncStorage
    await AsyncStorage.setItem('guestCart', JSON.stringify(existingCart));

    return 'Product added to cart!';
  }

  try {
    await axios.post(
      `${API_URL}/cart/add`,
      {
        productTitle: product.name,
        price: product.price,
        quantity: 1,
        productId: product._id,
        images: [selectedImage],
      },
      {
        headers: {
          Authorization: `Bearer ${await AsyncStorage.getItem('token')}`,
        },
      }
    );
    return 'Product added to cart!';
  } catch (error) {
    console.error('There was an error adding the product to the cart!', error);
    throw new Error('Failed to add product to cart!');
  }
};

// Fetch cart items from the API
export const fetchCart = async (token) => {
  try {
    const response = await axios.get(`${API_URL}/cart/`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.cart || [];
  } catch (error) {
    console.error('Failed to fetch cart', error);
    throw error; // Rethrow the error to be handled by the calling function
  }
};

// Remove item from cart
export const removeItemFromCart = async (productId, token) => {
  try {
    const response = await axios.delete(`${API_URL}/cart/remove`, {
      data: { productId },
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.cart || [];
  } catch (error) {
    console.error('Failed to remove item from cart', error);
    throw error;
  }
};

// Clear cart
export const clearCart = async (token) => {
  try {
    const response = await axios.delete(`${API_URL}/cart/clear`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.cart || [];
  } catch (error) {
    console.error('Failed to clear cart', error);
    throw error;
  }
};

// Fetch cart items
export const fetchCartCheckout = async () => {
  const token = await AsyncStorage.getItem('token');
  if (token) {
    const response = await axios.get(`${API_URL}/cart/`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.cart;
  } else {
    const savedCart = JSON.parse(await AsyncStorage.getItem('guestCart')) || [];
    return { items: savedCart };
  }
};

// Place order
export const placeOrder = async (orderDetails, cartItems, paymentMethod) => {
  const token = await AsyncStorage.getItem('token');
  const orderPayload = {
    items: cartItems,
    totalAmount: cartItems.reduce((total, item) => total + item.price * item.quantity, 0),
    paymentMethod,
    shippingAddress: {
      address: orderDetails.billingAddress,
      city: orderDetails.city,
      province: orderDetails.province,
      postalCode: orderDetails.zipcode,
      country: orderDetails.country,
    },
    contactNumber: orderDetails.phone,
    guestInfo: !token ? { name: orderDetails.fullName, email: orderDetails.email } : null,
  };

  const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};
  const response = await axios.post(`${API_URL}/order/place`, orderPayload, config);

  if (response.data.success && !token) {
    await AsyncStorage.removeItem('guestCart');
  }

  return response.data;
};


export default API_URL;
