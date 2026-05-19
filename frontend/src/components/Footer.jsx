import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top section-padding">
        <div className="container">
          <div className="footer-grid">
            
            <div className="footer-col">
              <Link to="/" className="footer-logo">
                <span>Jabha</span> Ayurveda
              </Link>
              <p className="footer-about">
                Greatest properly off ham exercise all. Unsatiable invitation its possession nor off. Embrace natural remedies and holistic healing practices.
              </p>
              <div className="social-links-footer">
                <a href="#"><FaFacebookF size={18} /></a>
                <a href="#"><FaTwitter size={18} /></a>
                <a href="#"><FaInstagram size={18} /></a>
              </div>
            </div>

            <div className="footer-col">
              <h3>Quick Links</h3>
              <ul className="footer-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/product">Products</Link></li>
                <li><Link to="/contact">Contact</Link></li>
                <li><Link to="/admin" style={{ color: 'var(--secondary-color)', fontWeight: 'bold' }}>Admin Panel</Link></li>
              </ul>
            </div>

            <div className="footer-col">
              <h3>Contact Info</h3>
              <ul className="contact-list">
                <li>
                  <MapPin size={20} className="icon" />
                  <span>Daulat Ram Colony, Dadri Gautam, Buddha nagra, Uttar Pardesh</span>
                </li>
                <li>
                  <Phone size={20} className="icon" />
                  <a href="tel:+919718412851">+91-9718412851</a>
                </li>
                <li>
                  <Mail size={20} className="icon" />
                  <a href="mailto:jabhaayurveda@gmail.com">jabhaayurveda@gmail.com</a>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h3>Work Hours</h3>
              <ul className="hours-list">
                <li>
                  <Clock size={20} className="icon" />
                  <div>
                    <strong>Monday - Saturday</strong>
                    <span>9:00 AM - 5:00 PM</span>
                  </div>
                </li>
              </ul>
              <a href="tel:+919718412851" className="btn btn-secondary mt-20">Call Us Today</a>
            </div>

          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Copy Right By Jabhaayurveda.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
