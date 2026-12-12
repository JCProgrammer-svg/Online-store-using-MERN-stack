import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const CartContext = createContext();

export function CartProvider({ children }) {

  const [cartItems, setCartItems] = useState([]);

  // GET CART FROM BACKEND
  const fetchCart = async () => {

    const token = localStorage.getItem("token");

    if (!token) {
      setCartItems([]);
      return;
    }

    try {

      const response = await axios.get(
        "http://localhost:5000/api/cart",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const items = response.data.cart.items || [];

      const formattedItems = items.map((item) => ({
        id: item.product._id,
        name: item.product.name,
        category: item.product.category,
        price: item.product.price,
        image: item.product.image,
        description: item.product.description,
        sizes: item.product.sizes,
        quantity: item.quantity,
        size: item.size
      }));

      setCartItems(formattedItems);

    } catch (error) {

      console.log(
        "Error fetching cart:",
        error.response?.data || error.message
      );

    }
  };


  // LOAD CART WHEN APP STARTS
  useEffect(() => {
    fetchCart();
  }, []);


  // ADD TO CART
  const addToCart = async (product, quantity, size) => {

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first");
      return;
    }

    try {

      await axios.post(
        "http://localhost:5000/api/cart/add",
        {
          productId: product.id,
          quantity,
          size
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      await fetchCart();

    } catch (error) {

      console.log(
        "Error adding to cart:",
        error.response?.data || error.message
      );

    }
  };


  // REMOVE FROM CART
  const removeFromCart = async (productId, size) => {

    const token = localStorage.getItem("token");

    if (!token) return;

    try {

      await axios.delete(
        "http://localhost:5000/api/cart/remove",
        {
          headers: {
            Authorization: `Bearer ${token}`
          },
          data: {
            productId,
            size
          }
        }
      );

      await fetchCart();

    } catch (error) {

      console.log(
        "Error removing from cart:",
        error.response?.data || error.message
      );

    }
  };


  // UPDATE QUANTITY
  const updateQuantity = async (productId, size, quantity) => {

    if (quantity < 1) return;

    const token = localStorage.getItem("token");

    if (!token) return;

    try {

      await axios.put(
        "http://localhost:5000/api/cart/update",
        {
          productId,
          size,
          quantity
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      await fetchCart();

    } catch (error) {

      console.log(
        "Error updating cart:",
        error.response?.data || error.message
      );

    }
  };


  // CLEAR CART
  const clearCart = async () => {

    const token = localStorage.getItem("token");

    if (!token) return;

    try {

      await axios.delete(
        "http://localhost:5000/api/cart/clear",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setCartItems([]);

    } catch (error) {

      console.log(
        "Error clearing cart:",
        error.response?.data || error.message
      );

    }
  };


  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
}


export function useCart() {
  return useContext(CartContext);
}