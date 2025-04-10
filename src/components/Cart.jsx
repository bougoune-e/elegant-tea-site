import React from 'react';
import './Cart.css';
import { useCart } from '../context/CartContext'; // Import useCart hook

// Remove placeholder data
// const cartItems = [...];

const Cart = ({ onClose }) => {
  // Get cart state and functions from context
  const { cartItems, removeItem, updateQuantity, clearCart, totalPrice } = useCart();

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert("Votre panier est vide !");
      return;
    }
    console.log("Cart: Proceeding to checkout with items:", cartItems);
    alert("Passer la commande - Fonctionnalité à implémenter");
    clearCart(); // Clear cart after "checkout"
    onClose(); // Close modal
  };

  const handleClearCart = () => {
    if (window.confirm("Êtes-vous sûr de vouloir vider le panier ?")) {
      clearCart();
    }
  };

  return (
    <div className="cart-overlay" onClick={onClose}> {/* Close on overlay click */}
      <div className="cart-modal" onClick={(e) => e.stopPropagation()}> {/* Prevent closing when clicking inside */}
        <div className="cart-header">
          <h2>Votre Panier</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="cart-items-list">
          {cartItems.length === 0 ? (
            <p style={{ textAlign: 'center', marginTop: '2rem' }}>Votre panier est vide.</p>
          ) : (
            cartItems.map(item => (
              <div key={`${item.id}-${item.options}`} className="cart-item">
                <div className="item-details">
                  <h3>{item.name}</h3>
                  <p>{item.options}</p>
                </div>
                <div className="item-price">{item.selectedPrice}</div>
                <div className="item-quantity">
                  <button onClick={() => updateQuantity(item.id, item.options, -1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.options, 1)}>+</button>
                </div>
                <button className="delete-item-btn" onClick={() => removeItem(item.id, item.options)}>🗑️</button>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
            <div className="cart-footer">
              <div className="subtotal">
                <span>Sous-total:</span>
                {/* Use totalPrice from context */}
                <span>{totalPrice.toFixed(2)} F</span>
              </div>
              {/* Connect checkout button */}
              <button className="checkout-btn" onClick={handleCheckout}>Passer la commande</button>
              {/* Connect clear cart button */}
              <button className="clear-cart-btn" onClick={handleClearCart}>Vider le panier</button>
            </div>
        )}
      </div>
    </div>
  );
};

export default Cart;

