import React, { useState } from 'react';
import axios from 'axios';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await axios.post('http://localhost:5000/api/inquiries', formData);
      setSuccess(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setSuccess(false), 5000);
    } catch (error) {
      console.error('Error submitting contact form:', error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="contact-page-wrapper">
      <section className="page-banner">
        <div className="container">
          <h1>Contact Us</h1>
          <p>Get in Touch with Our Ayurvedic Experts</p>
        </div>
      </section>

      <section className="contact-section section-padding">
        <div className="container grid-2-contact">
          {/* Info Side */}
          <div className="contact-info-side">
            <span className="subtitle">Connect With Us</span>
            <h2>We Welcome Your Queries & Consultations</h2>
            <p className="lead">
              Have questions about our treatments or remedies? Fill out the form or reach out directly using our contact information.
            </p>

            <div className="info-cards-list">
              <div className="info-item-card">
                <MapPin size={24} className="icon" />
                <div>
                  <h3>Our Location</h3>
                  <p>Daulat Ram Colony, Dadri Gautam, Buddha nagra, Uttar Pardesh</p>
                </div>
              </div>

              <div className="info-item-card">
                <Phone size={24} className="icon" />
                <div>
                  <h3>Call Support</h3>
                  <p><a href="tel:+919718412851">+91-9718412851</a></p>
                </div>
              </div>

              <div className="info-item-card">
                <Mail size={24} className="icon" />
                <div>
                  <h3>Email Address</h3>
                  <p><a href="mailto:jabhaayurveda@gmail.com">jabhaayurveda@gmail.com</a></p>
                </div>
              </div>

              <div className="info-item-card">
                <Clock size={24} className="icon" />
                <div>
                  <h3>Operating Hours</h3>
                  <p>9:00 AM - 5:00 PM, Monday - Saturday</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="contact-form-side">
            <div className="form-card">
              <h3>Send a Message</h3>
              {success && (
                <div className="alert-success mb-20">
                  Thank you! Your message was submitted successfully. We will get back to you shortly.
                </div>
              )}
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Your Name</label>
                  <input 
                    type="text" 
                    name="name" 
                    value={formData.name} 
                    onChange={handleInputChange} 
                    required 
                    placeholder="Enter your full name" 
                  />
                </div>

                <div className="form-group">
                  <label>Email Address</label>
                  <input 
                    type="email" 
                    name="email" 
                    value={formData.email} 
                    onChange={handleInputChange} 
                    required 
                    placeholder="Enter your email" 
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number</label>
                  <input 
                    type="tel" 
                    name="phone" 
                    value={formData.phone} 
                    onChange={handleInputChange} 
                    required 
                    placeholder="Enter your phone number" 
                  />
                </div>

                <div className="form-group">
                  <label>Message</label>
                  <textarea 
                    name="message" 
                    value={formData.message} 
                    onChange={handleInputChange} 
                    rows="5" 
                    required 
                    placeholder="Write your message here..."
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary w-full" disabled={submitting}>
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
