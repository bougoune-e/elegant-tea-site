import React from 'react'
import './HeroSection.css'
import backgroundImage from '../assets/ChatGPT Image 8 avr. 2025, 18_34_13.png'
import heroImage from '/nous/16.jpg'

const HeroSection = () => {
  return (
    <section className="hero" style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${backgroundImage})` }}>
      <div className="hero-container">
        <div className="hero-content">
          <h2>Bienvenue chez <span>Monsieur Thé</span></h2>
          <p>Découvrez nos délicieux bubble teas et smoothies artisanaux</p>
          <div className="description">
            <p>Une gorgée de bonheur : Nos bubble teas sont plus qu'une boisson, ce sont des instants magiques. Entre les perles fondantes et les saveurs fruitées, chaque gorgée vous transporte ailleurs. 🍓</p>
            <p>Smoothies fruitées et frais : Mangue, fraise, ananas ou fruit du dragon, nos smoothies sont mixés à la minute avec des fruits juteux et un soupçon de folie tropicale. 🥭</p>
            <p>Craquez pour le salé : Parce que la gourmandise ne s'arrête pas au sucré, nos frites croustillantes et notre poulet crousti-fondant sont là pour régaler toutes les faims ! 🍗</p>
          </div>
        </div>
        <div className="hero-image">
          <img src={heroImage} alt="Monsieur Thé Ambiance" />
        </div>
      </div>
    </section>
  )
}

export default HeroSection
