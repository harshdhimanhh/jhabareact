import React from 'react';
import { HeartPulse, Home, Brain, Apple } from 'lucide-react';
import './Services.css';

const Services = () => {
  const services = [
    {
      id: 1,
      title: 'Medical Care',
      description: 'Always Prioritizing Your Health and Well-being, Ensuring Comprehensive Care and Support Every Step of the Way.',
      icon: <HeartPulse size={40} />
    },
    {
      id: 2,
      title: 'Resident Care',
      description: 'Providing Compassionate Support and Tailored Solutions for Your Comfort and Well-being in a Nurturing Environment.',
      icon: <Home size={40} />
    },
    {
      id: 3,
      title: 'Memory Care',
      description: 'Empowering Individuals with Personalized Support and Innovative Solutions to Enhance Cognitive Function and Quality of Life.',
      icon: <Brain size={40} />
    },
    {
      id: 4,
      title: 'Nutrition Care',
      description: 'Tailoring Personalized Plans to Nourish Your Body, Promote Health, and Support Your Journey to Optimal Wellness.',
      icon: <Apple size={40} />
    }
  ];

  return (
    <section className="services section-padding">
      <div className="container">
        <div className="services-grid">
          {services.map((service) => (
            <div className="service-card" key={service.id}>
              <div className="icon-wrapper">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
