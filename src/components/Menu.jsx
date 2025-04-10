import React from 'react'
import { products } from '../data/product'
import './Menu.css'

function Menu({ onAdd }) {
    // Filter to get only a few products for the menu section
    const menuProducts = products.slice(0, 4);
    
    return (
      <section className="menu" id="menu">
        <h2 className="menu-title">Nos Délices</h2>
        <div className="product-grid">
          {menuProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p className="price">{product.displayPrice}</p>
              <button
                className="add-btn"
                onClick={() => onAdd(product)}
              >
                Ajouter au panier
              </button>
            </div>
          ))}
        </div>
      </section>
    )
  }
  
export default Menu
  