import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import './AboutPreview.css';

const AboutPreview = () => {
  const points = [
    'Explore ancient Ayurvedic principles for holistic wellness.',
    'Embrace natural healing methods for optimal health.',
    'Holistic Approach to Health and Healing'
  ];

  return (
    <section className="about-preview section-padding">
      <div className="container">
        <div className="about-grid">
          <div className="about-image-wrapper">
            <div className="image-frame">
              <img src="/ayurveda_massage.jpg" alt="Ayurvedic Treatment" className="main-img" />
              <div className="experience-badge">
                <span className="years">15+</span>
                <span className="text">Years<br/>Experience</span>
              </div>
            </div>
          </div>
          <div className="about-content">
            <span className="section-subtitle">About Jabha Ayurveda</span>
            <h2>Discover the Essence of Ayurveda</h2>
            <p className="lead">Embark on a transformative journey into the ancient wisdom of Ayurveda, a holistic system that harmonizes mind, body, and spirit.</p>
            <p className="description">
              Explore time-tested principles and practices rooted in natural healing, offering profound insights into optimal health, vitality, and inner balance. Our experienced practitioners are dedicated to guiding you through a personalized journey to wellness.
            </p>
            
            <ul className="feature-list">
              {points.map((point, index) => (
                <li key={index}>
                  <CheckCircle2 className="check-icon" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <a href="/about" className="btn btn-primary mt-30">Read More</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
