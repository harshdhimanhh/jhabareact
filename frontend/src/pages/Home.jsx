import React from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import AboutPreview from '../components/AboutPreview';
import PopularProducts from '../components/PopularProducts';
import PromoBanners from '../components/PromoBanners';
import Treatments from '../components/Treatments';
import Testimonials from '../components/Testimonials';

const Home = () => {
  return (
    <div className="home-page">
      <Hero />
      <Services />
      <AboutPreview />
      <PopularProducts />
      <PromoBanners />
      <Treatments />
      <Testimonials />
    </div>
  );
};

export default Home;
