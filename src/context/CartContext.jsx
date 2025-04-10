import React, { createContext, useState, useContext } from 'react';

// 1. Create the Context
const CartContext = createContext();

// 2. Create a Provider Component
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // --- Cart Manipulation Functions ---

  // Add item (or increment quantity if item already exists)
  const addToCart = (productToAdd) => {
    console.log('CartContext: Adding to cart:', productToAdd);
    
    setCartItems(prevItems => {
      // Check if item with same ID and options exists
      const existingItem = prevItems.find(item => 
        item.id === productToAdd.id && item.options === productToAdd.options
      );

      if (existingItem) {
        // Update quantity if item exists
        return prevItems.map(item =>
          (item.id === productToAdd.id && item.options === productToAdd.options)
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // Add new item with quantity 1
        return [...prevItems, { ...productToAdd, quantity: 1 }];
      }
    });
  };

  // Remove item completely
  const removeItem = (itemId, options) => {
    setCartItems(prevItems => 
      prevItems.filter(item => 
        !(item.id === itemId && item.options === options)
      )
    );
  };

  // Update quantity (handles increment/decrement)
  const updateQuantity = (itemId, options, amount) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        (item.id === itemId && item.options === options)
          ? { ...item, quantity: Math.max(1, item.quantity + amount) }
          : item
      ).filter(item => item.quantity > 0)
    );
  };

  // Clear the entire cart
  const clearCart = () => {
    setCartItems([]);
  };

  // --- Value provided by the context ---
  const value = {
    cartItems,
    addToCart,
    removeItem,
    updateQuantity,
    clearCart,
    // Add other values like total count or total price if needed
    itemCount: cartItems.reduce((sum, item) => sum + item.quantity, 0),
    totalPrice: cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

// 3. Create a custom hook for easy consumption
export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}; 