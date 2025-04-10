import React, { useState } from 'react';
import './MenuNav.css';

const MenuNav = ({ onCategoryChange }) => {
  const [activeCategory, setActiveCategory] = useState('Tous');

  const handleCategoryClick = (category) => {
    setActiveCategory(category);
    onCategoryChange(category);
  };

  return (
    <div className="menu-section">
      <h1 className="menu-title">Notre Menu</h1>
      
      <div className="category-filters">
        <button 
          className={`category-btn ${activeCategory === 'Tous' ? 'active' : ''}`}
          onClick={() => handleCategoryClick('Tous')}
        >
          Tous
        </button>
        <button 
          className={`category-btn ${activeCategory === 'tea' ? 'active' : ''}`}
          onClick={() => handleCategoryClick('tea')}
        >
          Nos Thés
        </button>
        <button 
          className={`category-btn ${activeCategory === 'pastry' ? 'active' : ''}`}
          onClick={() => handleCategoryClick('pastry')}
        >
          Nos Pâtisseries
        </button>
        <button 
          className={`category-btn ${activeCategory === 'coffee' ? 'active' : ''}`}
          onClick={() => handleCategoryClick('coffee')}
        >
          Nos Cafés
        </button>
        <button 
          className={`category-btn ${activeCategory === 'specialty' ? 'active' : ''}`}
          onClick={() => handleCategoryClick('specialty')}
        >
          Spécialités
        </button>
      </div>
    </div>
  );
};

export default MenuNav; 