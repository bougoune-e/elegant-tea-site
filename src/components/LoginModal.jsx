import React from 'react';
import './LoginModal.css';

const LoginModal = ({ onClose }) => {

  const handleSubmit = (event) => {
    event.preventDefault();
    // Add actual login logic here
    console.log('Login submitted');
    onClose(); // Close modal after submission (for now)
  };

  return (
    <div className="login-overlay" onClick={onClose}>
      <div className="login-modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        <div className="login-header">
          <h2>Connexion</h2>
        </div>
        <form className="login-form" onSubmit={handleSubmit}>
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" required />

          <label htmlFor="password">Mot de passe</label>
          <input type="password" id="password" name="password" required />

          <button type="submit">Se connecter</button>
        </form>
        <div className="login-options">
          <a href="#">Mot de passe oublié ?</a> | <a href="#">Créer un compte</a>
        </div>
      </div>
    </div>
  );
};

export default LoginModal; 