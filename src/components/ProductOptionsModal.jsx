import React, { useState, useEffect } from 'react';
import './ProductOptionsModal.css';

const ProductOptionsModal = ({ product, onClose, onAddToCart }) => {
  const [temperature, setTemperature] = useState('chaud');
  const [selectedPrice, setSelectedPrice] = useState(null);

  // Check if product has multiple prices
  const hasMultiplePrices = product.displayPrice.includes('/');
  const prices = hasMultiplePrices 
    ? product.displayPrice.split('/').map(p => p.trim())
    : [product.displayPrice];

  // Set initial selected price
  useEffect(() => {
    setSelectedPrice(prices[0]);
    
    // If it's not a temperature-required product and has no multiple prices,
    // add to cart immediately
    if (!shouldShowTemperature && !hasMultiplePrices) {
      handleSubmit();
    }
  }, []);

  // Check if we should show temperature options
  const shouldShowTemperature = ['juice', 'coffee', 'tea'].includes(product.category);

  const handleSubmit = () => {
    const options = {
      selectedPrice: selectedPrice || product.displayPrice
    };

    // Only add temperature to options if it's required
    if (shouldShowTemperature) {
      if (!temperature) {
        alert("Veuillez sélectionner une température.");
        return;
      }
      options.temperature = temperature;
    }

    onAddToCart(product, options);
    onClose();
  };

  // If it's not a temperature product and has no price options,
  // don't show the modal at all
  if (!shouldShowTemperature && !hasMultiplePrices) {
    return null;
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>×</button>
        
        <h2>{product.name}</h2>
        
        <div className="options-section">
          {/* Only show temperature options for juice, coffee, and tea */}
          {shouldShowTemperature && (
            <>
              <h3>Température</h3>
              <div className="temperature-options">
                <button 
                  className={`option-btn ${temperature === 'chaud' ? 'active' : ''}`}
                  onClick={() => setTemperature('chaud')}
                >
                  Chaud 🔥
                </button>
                <button 
                  className={`option-btn ${temperature === 'glacé' ? 'active' : ''}`}
                  onClick={() => setTemperature('glacé')}
                >
                  Glacé ❄️
                </button>
              </div>
            </>
          )}

          {/* Show price options if product has multiple prices */}
          {hasMultiplePrices && (
            <div className="price-options">
              <h3>Format et Prix</h3>
              <div className="price-buttons">
                {prices.map((price, index) => (
                  <button
                    key={index}
                    className={`option-btn ${selectedPrice === price ? 'active' : ''}`}
                    onClick={() => setSelectedPrice(price)}
                  >
                    {price}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <button 
          className="add-to-cart-confirm"
          onClick={handleSubmit}
        >
          Ajouter au panier
        </button>
      </div>
    </div>
  );
};

export default ProductOptionsModal; 