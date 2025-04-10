    // src/components/ProductList.jsx
    import React, { useState } from 'react';
    import { useCart } from '../context/CartContext';
    import { products } from '../data/product';
    import './ProductList.css'; // Import styles
    import Notification from './Notification';
    import MenuNav from './MenuNav';
    import ProductOptionsModal from './ProductOptionsModal';

    const ProductList = () => {
      const { addToCart } = useCart();
      const [showNotification, setShowNotification] = useState(false);
      const [notificationMessage, setNotificationMessage] = useState('');
      const [selectedCategory, setSelectedCategory] = useState('Tous');
      const [selectedProduct, setSelectedProduct] = useState(null);

      const handleAddToCart = (product, options) => {
        try {
          // Only check temperature for drinks (juice, coffee, tea)
          const needsTemperature = ['juice', 'coffee', 'tea'].includes(product.category);
          
          if (needsTemperature && !options.temperature) {
            throw new Error("Veuillez sélectionner une température.");
          }

          // Extract numeric price from the selected price string
          const priceString = options.selectedPrice || product.displayPrice;
          const numericPrice = parseInt(priceString.match(/\d+/)[0]);
          
          // Only include temperature in options string if it's a drink
          const optionsString = needsTemperature 
            ? `${options.temperature} - ${priceString}`
            : priceString;
          
          addToCart({
            ...product,
            price: numericPrice,
            selectedPrice: priceString,
            options: optionsString
          });

          setNotificationMessage(`✅ ${product.name} ${needsTemperature ? `(${options.temperature})` : ''} ajouté au panier!`);
          setShowNotification(true);
          setTimeout(() => {
            setShowNotification(false);
            setNotificationMessage('');
          }, 4000);
        } catch (error) {
          setNotificationMessage(`❌ ${error.message}`);
          setShowNotification(true);
          setTimeout(() => {
            setShowNotification(false);
            setNotificationMessage('');
          }, 4000);
        }
      };

      const handleHideNotification = () => {
        setShowNotification(false);
      };

      const handleCategoryChange = (category) => {
        setSelectedCategory(category);
      };

      const filteredProducts = products.filter(product => 
        selectedCategory === 'Tous' || product.category === selectedCategory.toLowerCase()
      );

      return (
        <>
          <MenuNav onCategoryChange={handleCategoryChange} />
          <div className="product-list">
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <div key={product.id} className="product-card">
                  <div className="product-image-container">
                    <img src={product.image} alt={product.name} className="product-image" />
                    {product.popular && <span className="popular-tag">Populaire</span>}
                  </div>
                  <div className="product-info">
                    <h3 className="product-name">{product.name}</h3>
                    <p className="product-description">{product.description}</p>
                    <p className="product-price">{product.displayPrice}</p>
                    <button
                      className="add-to-cart-button"
                      onClick={() => setSelectedProduct(product)}
                    >
                      <span className="button-text">Ajouter au panier</span>
                      <span className="button-icon">🛒</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {selectedProduct && (
            <ProductOptionsModal
              product={selectedProduct}
              onClose={() => setSelectedProduct(null)}
              onAddToCart={handleAddToCart}
            />
          )}

          <Notification
            message={notificationMessage}
            isVisible={showNotification}
            onHide={handleHideNotification}
          />
        </>
      );
    };

    export default ProductList;