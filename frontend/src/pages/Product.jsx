import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { ShoppingBag, ArrowRight, X, ShoppingCart } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import './Product.css';

const Product = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  // Inquiry Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [prodsRes, catsRes] = await Promise.all([
        axios.get('http://localhost:5000/api/products'),
        axios.get('http://localhost:5000/api/categories')
      ]);
      setProducts(prodsRes.data);
      setCategories(catsRes.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching dynamic products/categories:', error);
      setLoading(false);
    }
  };

  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter((p) => p.category === selectedCategory);

  const handleInquiryOpen = (product) => {
    setSelectedProduct(product);
    setFormData({
      ...formData,
      message: `I would like to inquire about the product: ${product.name}. Please provide details.`
    });
    setSuccess(false);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await axios.post('http://localhost:5000/api/inquiries', formData);
      setSuccess(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setSelectedProduct(null), 3000); // Close modal after 3s on success
    } catch (err) {
      console.error('Error sending inquiry:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const { addToCart } = useContext(CartContext);
  const filterTabs = ['All', ...categories.map((c) => c.name)];

  return (
    <div className="product-page-wrapper">
      <section className="page-banner">
        <div className="container">
          <h1>Our Products</h1>
          <p>100% Pure, Organic & Authentic Ayurvedic Remedies</p>
        </div>
      </section>

      <section className="products-section section-padding">
        <div className="container">
          {/* Category Filter */}
          <div className="category-filters">
            {filterTabs.map((cat) => (
              <button 
                key={cat} 
                className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="loading-spinner">Loading remedies...</div>
          ) : (
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <div className="product-card" key={product._id || product.name}>
                  <div className="product-img-wrapper">
                    <img src={product.image} alt={product.name} />
                    <span className="category-tag">{product.category}</span>
                  </div>
                  <div className="product-info">
                    <h3>{product.name}</h3>
                    <p className="description">{product.description}</p>
                    <div className="price-row-action">
                      <span className="price">₹{product.price}</span>
                      <div className="card-action-btns">
                        <button className="btn btn-add-cart" onClick={() => addToCart(product)}>
                          Add to Cart <ShoppingCart size={15} />
                        </button>
                        <button className="btn btn-inq-card" onClick={() => handleInquiryOpen(product)}>
                          Inquire
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Inquiry Modal */}
      {selectedProduct && (
        <div className="modal-backdrop">
          <div className="modal-content">
            <button className="close-btn" onClick={() => setSelectedProduct(null)}><X /></button>
            <h2>Inquire for {selectedProduct.name}</h2>
            <p className="modal-desc">Fill out the form below to receive a personalized callback/details regarding this medicine.</p>
            
            {success ? (
              <div className="alert-success">Thank you! Your inquiry has been sent. We will contact you soon.</div>
            ) : (
              <form onSubmit={handleInquirySubmit}>
                <div className="form-group">
                  <label>Your Name</label>
                  <input 
                    type="text" 
                    name="name" 
                    value={formData.name} 
                    onChange={handleInputChange} 
                    required 
                    placeholder="Enter your name" 
                  />
                </div>
                <div className="form-group-row">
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
                      placeholder="Enter phone number" 
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea 
                    name="message" 
                    value={formData.message} 
                    onChange={handleInputChange} 
                    rows="4" 
                    required
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary w-full" disabled={submitting}>
                  {submitting ? 'Sending...' : 'Submit Inquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Product;
