import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowRight, Sparkles } from 'lucide-react';
import './PromoBanners.css';

const PromoBanners = () => {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/banners');
        setBanners(response.data);
      } catch (err) {
        console.error('Error fetching promo banners:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchBanners();
  }, []);

  if (loading || banners.length === 0) {
    return null; // Don't render anything if empty or loading
  }

  return (
    <section className="promo-banners-section section-padding">
      <div className="container">
        <div className="promo-banners-grid">
          {banners.map((banner) => (
            <div className="promo-banner-card" key={banner._id}>
              {/* Background Image with elegant overlay */}
              <div className="promo-bg-img-wrapper">
                <img src={banner.image} alt={banner.title} className="promo-bg-img" />
                <div className="promo-overlay-gradient"></div>
              </div>

              {/* Banner content */}
              <div className="promo-content">
                {banner.subtitle && (
                  <span className="promo-tag">
                    <Sparkles size={12} className="tag-sparkle" /> {banner.subtitle}
                  </span>
                )}
                <h3 className="promo-title">{banner.title}</h3>
                {banner.description && <p className="promo-desc">{banner.description}</p>}
                
                <Link to={banner.buttonLink || '/product'} className="btn btn-secondary promo-btn">
                  {banner.buttonText || 'Discover remedies'} <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PromoBanners;
