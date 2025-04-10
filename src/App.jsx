import React, { useState } from 'react'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import ProductList from './components/ProductList'
import Contact from './components/Contact'
import Cart from './components/Cart'
import LoginModal from './components/LoginModal'
import AboutSection from './components/AboutSection'
import Locations from './components/Locations'
import { CartProvider } from './context/CartContext'

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  const toggleLogin = () => {
    setIsLoginOpen(!isLoginOpen);
  };

  return (
    <CartProvider>
      <div className="app-container">
        <Header onCartClick={toggleCart} onLoginClick={toggleLogin} />
        <HeroSection />
        <ProductList />
        <AboutSection />
        <Locations />
        <Contact />
        {isCartOpen && <Cart onClose={toggleCart} />}
        {isLoginOpen && <LoginModal onClose={toggleLogin} />}
      </div>
    </CartProvider>
  )
}

export default App
