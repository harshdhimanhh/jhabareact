import React from 'react';
import { CheckCircle2, Shield, Heart, Award } from 'lucide-react';
import './About.css';

const About = () => {
  const points = [
    'Authentic Ayurvedic herbs and premium quality solutions.',
    'Highly experienced and certified practitioners.',
    'Customized therapeutic consultations tailored to individual health.',
    'Fully integrated holistic wellness regimes.'
  ];

  return (
    <div className="about-page-wrapper">
      {/* Banner */}
      <section className="page-banner">
        <div className="container">
          <h1>About Us</h1>
          <p>Rooted in Ancient Wisdom, Dedicated to Your Modern Wellness</p>
        </div>
      </section>

      {/* Main Philosophy */}
      <section className="about-intro section-padding">
        <div className="container grid-2">
          <div className="about-intro-text">
            <span className="subtitle">Our Philosophy</span>
            <h2>Discover the Essence of True Ayurvedic Healing</h2>
            <p className="lead">
              At Jabha Ayurveda, we believe that genuine health is a state of vibrant balance between mind, body, and spirit.
            </p>
            <p>
              We bring centuries-old natural healing practices to contemporary life. Our remedies are crafted using organic formulations, curated under rigorous traditional guidelines to ensure authentic healing and vitality.
            </p>
            <ul className="philosophies-list">
              {points.map((pt, i) => (
                <li key={i}>
                  <CheckCircle2 size={18} className="icon" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="about-intro-image">
            <div className="image-wrapper">
              <img src="/ayurveda_hero.jpg" alt="Ayurveda healing" />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="core-values section-padding">
        <div className="container">
          <div className="section-title">
            <span>Our Principles</span>
            <h2>Why Choose Jabha Ayurveda?</h2>
          </div>
          <div className="values-grid">
            <div className="value-card">
              <Shield size={40} className="icon" />
              <h3>100% Purity</h3>
              <p>All our herbs are sourced ethically and prepared without any heavy metals or synthetic adulterants.</p>
            </div>
            <div className="value-card">
              <Heart size={40} className="icon" />
              <h3>Holistic Care</h3>
              <p>We treat the individual, not just the symptoms, restoring long-term cellular harmony.</p>
            </div>
            <div className="value-card">
              <Award size={40} className="icon" />
              <h3>Expert Guidance</h3>
              <p>Consultations are carried out by seasoned certified experts with generations of knowledge.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
