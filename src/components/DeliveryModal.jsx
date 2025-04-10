import React, { useState } from 'react';
import './DeliveryModal.css';

const DeliveryModal = ({ onClose }) => {
  const [location, setLocation] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!location) {
      alert('Veuillez ajouter votre localisation');
      return;
    }
    // Here you would handle the delivery information
    console.log('Delivery info:', { location });
    onClose();
  };

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const mapsLink = `https://www.google.com/maps?q=${position.coords.latitude},${position.coords.longitude}`;
          setLocation(mapsLink);
        },
        (error) => {
          alert('Erreur de géolocalisation: ' + error.message);
        }
      );
    } else {
      alert('La géolocalisation n\'est pas supportée par votre navigateur');
    }
  };

  return (
    <div className="delivery-modal-overlay" onClick={onClose}>
      <div className="delivery-modal-content" onClick={e => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>×</button>
        <h2>Votre Localisation</h2>
        
        <form onSubmit={handleSubmit} className="delivery-form">
          <div className="location-section">
            <div className="location-input">
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Lien Google Maps de votre localisation"
                className="location-field"
              />
              <button 
                type="button" 
                onClick={handleGetLocation}
                className="get-location-btn"
              >
                📍 Obtenir ma position
              </button>
            </div>
          </div>

          <button type="submit" className="confirm-btn">
            Confirmer
          </button>
        </form>
      </div>
    </div>
  );
};

export default DeliveryModal; 