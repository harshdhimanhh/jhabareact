import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, Menu, X, ShoppingBag } from 'lucide-react';
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';
import { CartContext } from '../context/CartContext';
import CartDrawer from './CartDrawer';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { cartCount, setIsCartOpen } = useContext(CartContext);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="top-bar">
        <div className="container top-bar-inner">
          <div className="contact-info">
            <a href="tel:+919718412851"><Phone size={14} /> +91-9718412851</a>
            <a href="mailto:jabhaayurveda@gmail.com"><Mail size={14} /> jabhaayurveda@gmail.com</a>
          </div>
          <div className="social-links">
            <a href="#"><FaFacebookF size={14} /></a>
            <a href="#"><FaTwitter size={14} /></a>
            <a href="#"><FaInstagram size={14} /></a>
          </div>
        </div>
      </div>
      
      <nav className="navbar container">
        <Link to="/" className="logo">
          {/* Typically would be an image, using text for now */}
          <span>Jabha</span> Ayurveda
        </Link>
        
        <div className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}>
          <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
          <Link to="/about" onClick={() => setIsMobileMenuOpen(false)}>About</Link>
          <Link to="/product" onClick={() => setIsMobileMenuOpen(false)}>Product</Link>
          <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
          <a href="tel:+919718412851" className="btn btn-primary d-mobile">Call Us Now</a>
        </div>

        <div className="nav-actions">
          {/* Shopping Cart Icon with Badge */}
          <button className="cart-toggle-btn" onClick={() => setIsCartOpen(true)}>
            <ShoppingBag size={22} />
            {cartCount > 0 && <span className="cart-badge-num">{cartCount}</span>}
          </button>

          <a href="tel:+919718412851" className="btn btn-primary d-desktop">Call Us Now</a>
          <button className="mobile-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      <CartDrawer />
    </header>
  );
};

export default Navbar;
