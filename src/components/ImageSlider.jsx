import React, { useEffect } from 'react';
import './ImageSlider.css';

const ImageSlider = () => {
  useEffect(() => {
    const handleNext = () => {
      const items = document.querySelectorAll('.slide .item');
      document.querySelector('.slide').appendChild(items[0]);
    };

    const handlePrev = () => {
      const items = document.querySelectorAll('.slide .item');
      document.querySelector('.slide').prepend(items[items.length - 1]);
    };

    // Add event listeners
    const nextButton = document.querySelector('.next');
    const prevButton = document.querySelector('.prev');
    
    if (nextButton && prevButton) {
      nextButton.addEventListener('click', handleNext);
      prevButton.addEventListener('click', handlePrev);
    }

    // Cleanup
    return () => {
      if (nextButton && prevButton) {
        nextButton.removeEventListener('click', handleNext);
        prevButton.removeEventListener('click', handlePrev);
      }
    };
  }, []);

  // Array of all images
  const images = [
    { url: 'nous/0.jpg', name: 'Notre Univers', description: 'Un voyage dans le monde du thé' },
    { url: 'nous/1.jpg', name: 'Nos Créations', description: 'Des saveurs uniques et raffinées' },
    { url: 'nous/2.jpg', name: 'Notre Expertise', description: 'Le savoir-faire traditionnel' },
    { url: 'nous/3.jpg', name: 'Nos Ingrédients', description: 'La qualité avant tout' },
    { url: 'nous/4.jpg', name: 'Notre Service', description: 'Une expérience personnalisée' },
    { url: 'nous/5.jpg', name: 'Nos Valeurs', description: 'L\'authenticité au quotidien' },
    { url: 'nous/6.jpg', name: 'Notre Passion', description: 'L\'amour du thé parfait' },
    { url: 'nous/7.jpg', name: 'Notre Art', description: 'La beauté dans chaque tasse' },
    { url: 'nous/8.jpg', name: 'Notre Sélection', description: 'Les meilleurs thés du monde' },
    { url: 'nous/9.jpg', name: 'Notre Ambiance', description: 'Un moment de détente unique' },
    { url: 'nous/10.jpg', name: 'Notre Savoir-faire', description: 'L\'excellence dans chaque détail' },
    { url: 'nous/11.jpg', name: 'Notre Tradition', description: 'L\'héritage du thé' },
    { url: 'nous/12.jpg', name: 'Notre Innovation', description: 'La modernité rencontre la tradition' },
    { url: 'nous/13.jpg', name: 'Notre Engagement', description: 'La qualité sans compromis' },
    { url: 'nous/14.jpg', name: 'Notre Histoire', description: 'Une aventure passionnante' },
    { url: 'nous/15.jpg', name: 'Notre Vision', description: 'L\'avenir du thé' },
    { url: 'nous/16.jpg', name: 'Notre Équipe', description: 'Des passionnés à votre service' },
    { url: 'nous/17.jpg', name: 'Notre Philosophie', description: 'L\'excellence au quotidien' },
    { url: 'nous/18.jpg', name: 'Notre Promesse', description: 'Une expérience inoubliable' }
  ];

  return (
    <section className="slider-section">
      <div className="container">
        <div className="slide">
          {images.map((image, index) => (
            <div key={index} className="item" style={{ backgroundImage: `url('${image.url}')` }}>
              <div className="content">
                <div className="name">{image.name}</div>
                <div className="des">{image.description}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="button">
          <button className="prev"><i className="fa-solid fa-arrow-left"></i></button>
          <button className="next"><i className="fa-solid fa-arrow-right"></i></button>
        </div>
      </div>
    </section>
  );
};

export default ImageSlider; 