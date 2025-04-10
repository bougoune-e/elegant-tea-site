import React from 'react'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3>🍵 Monsieur Thé</h3>
        <p>Merci de votre visite ! À très bientôt pour une nouvelle pause gourmande. 💖</p>
        <ul className="footer-links">
          <li><a href="#menu">Menu</a></li>
          <li><a href="#contact">Contact</a></li>
          <li><a href="#conditions">Conditions</a></li>
        </ul>
        <p className="footer-copy">© {new Date().getFullYear()} Monsieur Thé. Tous droits réservés.</p>
      </div>
    </footer>
  )
}

export default Footer
