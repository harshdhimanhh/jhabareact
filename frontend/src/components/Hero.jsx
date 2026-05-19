import React from 'react';
import { ArrowRight, Leaf, ShieldCheck, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="container hero-grid">
        
        {/* Left Column: Premium Typography & Copy */}
        <div className="hero-text-content">
          <div className="badge-wrapper animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <span className="premium-badge">
              <Leaf size={14} className="icon-gold" />
              100% Pure & Authentic Ayurvedic Care
            </span>
          </div>

          <h1 className="hero-title animate-fade-in" style={{ animationDelay: '0.3s' }}>
            Ancient Wisdom for <br />
            <span className="highlight-text">Holistic Wellness</span>
          </h1>

          <p className="hero-description animate-fade-in" style={{ animationDelay: '0.5s' }}>
            Experience the healing power of authentic Ayurveda. Discover customized natural remedies, expert clinical treatments, and premium organic formulations crafted to restore perfect balance to your body, mind, and spirit.
          </p>

          <div className="hero-btn-group animate-fade-in" style={{ animationDelay: '0.7s' }}>
            <Link to="/product" className="btn btn-primary btn-hero-explore">
              Explore Remedies <ArrowRight size={18} />
            </Link>
            <Link to="/contact" className="btn btn-secondary btn-hero-consult">
              Book Consultation
            </Link>
          </div>

          {/* Trust trustmarks */}
          <div className="trust-features animate-fade-in" style={{ animationDelay: '0.9s' }}>
            <div className="trust-item">
              <ShieldCheck size={18} className="icon-green" />
              <span>WHO-GMP Certified</span>
            </div>
            <div className="trust-item">
              <Award size={18} className="icon-green" />
              <span>Expert Doctors Consultation</span>
            </div>
          </div>
        </div>

        {/* Right Column: Premium Frame & Floating elements */}
        <div className="hero-visual-content animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <div className="image-frame-wrapper">
            <div className="gold-accent-border"></div>
            <img 
              src="/ayurveda_hero.jpg" 
              alt="Ayurvedic Healing Therapy" 
              className="hero-main-img" 
            />
            
            {/* Overlapping small visual card */}
            <div className="overlapping-img-card">
              <img src="/ayurveda_herbs.jpg" alt="Natural Herbs" />
            </div>

            {/* Floating badge */}
            <div className="floating-trust-badge">
              <span className="number">10K+</span>
              <span className="label">Patients Cured</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
