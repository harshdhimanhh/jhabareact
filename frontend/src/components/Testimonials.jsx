import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { Quote } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/pagination';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      text: "Jabha Ayurveda's commitment to quality and authenticity shines through in their products, offering effective solutions for various health concerns.",
      name: "Happy Patient"
    },
    {
      id: 2,
      text: "I'm grateful for Jabha Ayurveda's personalized care, guiding me towards holistic wellness and empowering me on my healing journey.",
      name: "Wellness Seeker"
    },
    {
      id: 3,
      text: "Jabha Ayurveda transformed my health with their authentic remedies, providing relief from chronic ailments and restoring balance naturally.",
      name: "Grateful Client"
    }
  ];

  return (
    <section className="testimonials section-padding">
      <div className="container">
        <div className="section-title">
          <span className="section-subtitle">Testimonials</span>
          <h2>Stories From Our Patients</h2>
          <p>We believe in providing the best possible care to all our existing patients and welcome new patients to sample.</p>
        </div>

        <div className="testimonials-wrapper">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000 }}
            breakpoints={{
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              }
            }}
            className="testimonials-swiper"
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <div className="testimonial-card">
                  <div className="quote-icon">
                    <Quote size={40} />
                  </div>
                  <p className="testimonial-text">"{testimonial.text}"</p>
                  <div className="testimonial-author">
                    <div className="author-avatar">
                      {testimonial.name.charAt(0)}
                    </div>
                    <h4>{testimonial.name}</h4>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
