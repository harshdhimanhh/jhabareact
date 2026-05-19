import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ArrowRight } from 'lucide-react';
import './Treatments.css';

const Treatments = () => {
  const [treatments, setTreatments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTreatments = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/treatments');
        setTreatments(response.data);
      } catch (err) {
        console.error('Error fetching treatments:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchTreatments();
  }, []);

  return (
    <section className="treatments section-padding">
      <div className="container">
        <div className="section-title">
          <span className="section-subtitle">Our Services</span>
          <h2>Ayurvedic Treatments</h2>
          <p>Ayurvedic medicine offers a range of services to promote health and treat various health conditions. Here are some common services provided by Ayurvedic practitioners.</p>
        </div>

        <div className="treatments-grid">
          {loading ? (
            <div className="loading-spinner">Loading treatments...</div>
          ) : (
            treatments.map((item) => (
              <div className="treatment-card" key={item._id || item.title}>
                <div className="card-img-wrapper">
                  <img src={item.image} alt={item.title} />
                  <div className="card-overlay"></div>
                </div>
                <div className="card-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <a href="/product" className="read-more">
                    Read More <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default Treatments;
