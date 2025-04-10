import React from 'react';
import './AboutSection.css';
import ImageSlider from './ImageSlider';

const AboutSection = () => {
  return (
    <>
      <section className="about-section">
        <div className="about-container">
          <h2 className="about-title">À Propos de Nous et l'Histoire de Monsieur Thé</h2>
          
          <div className="about-content">
            <p className="about-text">
              Fondé en 2020, Monsieur Thé est né d'une passion pour les saveurs
              authentiques et les boissons innovantes. Notre mission est de vous faire
              découvrir l'univers fascinant du Bubble Tea avec des produits de qualité,
              préparés à partir d'ingrédients soigneusement sélectionnés.
            </p>
            
            <p className="about-text">
              Nos thés sont importés directement de Taïwan et de Chine, berceau du
              Bubble Tea. Chaque boisson est préparée sur commande, avec amour et
              attention, pour vous garantir une expérience gustative unique.
            </p>

            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">
                  <span role="img" aria-label="natural">🌿</span>
                </div>
                <h3>Ingrédients Naturels</h3>
              </div>

              <div className="feature-card">
                <div className="feature-icon">
                  <span role="img" aria-label="made to order">☕</span>
                </div>
                <h3>Fabriqué à la Commande</h3>
              </div>

              <div className="feature-card">
                <div className="feature-icon">
                  <span role="img" aria-label="passion">❤️</span>
                </div>
                <h3>Avec Passion</h3>
              </div>
            </div>
          </div>
        </div>
      </section>
      <ImageSlider />
    </>
  );
};

export default AboutSection; 