import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically handle the form submission
    console.log('Form submitted:', formData);
  };

  return (
    <>
      <section className="contact-container" id="contact">
        <h2>Contactez-nous</h2>
        <div className="contact-wrapper">
          <div className="contact-info">
            <div className="info-item">
              <i className="fas fa-store"></i>
              <h3>Page • Restaurant</h3>
            </div>
            
            <div className="info-item">
              <i className="fas fa-map-marker-alt"></i>
              <p>RUE DE COMMERCE LOME TOGO, Lomé, Togo</p>
            </div>
            
            <div className="info-item">
              <i className="fas fa-phone"></i>
              <p>98 17 21 21</p>
            </div>
            
            <div className="info-item">
              <i className="fas fa-envelope"></i>
              <p>shiyiyyds05@163.com</p>
            </div>
            
            <div className="info-item">
              <i className="fas fa-clock"></i>
              <p className="open-status">Actuellement ouvert</p>
            </div>
            
            <div className="info-item">
              <i className="fas fa-users"></i>
              <p>Sur place disponible</p>
            </div>
            
            <div className="info-item">
              <i className="fas fa-star"></i>
              <p>Pas encore évalué (2 avis)</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Nom:</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email:</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message:</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            <button type="submit">Envoyer ✉️</button>
          </form>
        </div>
      </section>

      <section className="social-section">
        <div className="social-container">
          <div className="social-links">
            <a 
              href="https://www.facebook.com/profile.php?id=100075443697842" 
              className="social-icon"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-facebook"></i>
            </a>
            <a 
              href="https://www.instagram.com/monsieurtheenafrique/reels/" 
              className="social-icon"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-instagram"></i>
            </a>
            <a 
              href="https://www.tiktok.com/@monsieurtheenafrique?_t=ZM-8vQ1EdeaX4x&_r=1" 
              className="social-icon"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-tiktok"></i>
            </a>
          </div>
          <a href="#" className="blog-button">
            DÉCOUVREZ LE BLOG
          </a>
        </div>
      </section>
    </>
  );
};

export default Contact;
