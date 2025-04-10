import React, { useState } from 'react'
import './Header.css'
import DeliveryModal from './DeliveryModal'

const Header = ({ onCartClick, onLoginClick }) => {
  const [isDeliveryModalOpen, setIsDeliveryModalOpen] = useState(false);

  const handleDeliveryClick = () => {
    setIsDeliveryModalOpen(true);
  };

  return (
    <header className="header">
      <div className="logo">
        <img src="/Monsieur-THE/redo.jpg" alt="Tea Logo" />
        <h1>Monsieur Thé</h1>
      </div>
      <nav className="nav">
        <ul>
          <li><a href="#home">Accueil</a></li>
          <li><button className="cart-btn" onClick={onCartClick}>🛒 Panier</button></li>
          <li><button className="delivery-btn" onClick={handleDeliveryClick}>🚚 Livraison</button></li>
          <li><button className="login-btn" onClick={onLoginClick}>🔑 Connexion</button></li>
        </ul>
      </nav>
      {isDeliveryModalOpen && (
        <DeliveryModal onClose={() => setIsDeliveryModalOpen(false)} />
      )}
    </header>
  )
}

export default Header
