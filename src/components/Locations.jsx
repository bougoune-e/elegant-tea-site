import React from 'react';
import './Locations.css';

const Locations = () => {
  const locations = [
    {
      name: "Monsieur Thé Agoe",
      address: "Agoe",
      mapLink: "https://g.co/kgs/oP9yeFr"
    },
    {
      name: "Mr thé sagbado",
      address: "Sagbado",
      mapLink: "https://g.co/kgs/jVtZGbw"
    },
    {
      name: "Monsieur Thé (ENA)",
      address: "ENA",
      mapLink: "https://g.co/kgs/u7F75WM"
    },
    {
      name: "Monsieur thé Novissi",
      address: "Novissi",
      mapLink: "https://g.co/kgs/HsPFBYq"
    },
    {
      name: "Monsieur Thé ZANGUERA",
      address: "ZANGUERA",
      mapLink: "https://g.co/kgs/eZEP52T"
    },
    {
      name: "Monsieur thé anfamé",
      address: "Anfamé",
      mapLink: "https://g.co/kgs/Kazz52E"
    },
    {
      name: "Monsieur Thé SOGBOSSITO",
      address: "SOGBOSSITO",
      mapLink: "https://g.co/kgs/G2dBkKb"
    }
  ];

  return (
    <section className="locations-section">
      <div className="locations-container">
        <h2 className="locations-title">NOS BOUTIQUES</h2>
        <div className="locations-grid">
          {locations.map((location, index) => (
            <div key={index} className="location-card">
              <div className="location-icon">
                📍
              </div>
              <h3>{location.name}</h3>
              <p>{location.address}</p>
              <a 
                href={location.mapLink} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="direction-btn"
              >
                🗺️ LIEN MAPS
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Locations; 