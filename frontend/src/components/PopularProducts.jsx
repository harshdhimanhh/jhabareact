import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { ArrowRight, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import './PopularProducts.css';

const PopularProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/products');
        // Get top 4 products for popular display
        setProducts(response.data.slice(0, 4));
      } catch (err) {
        console.error('Error fetching popular products:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <section className="popular-products section-padding">
      <div className="container">
        <div className="section-title">
          <span className="section-subtitle">Our Bestsellers</span>
          <h2>Popular Remedies</h2>
          <p>Discover our highly-acclaimed organic Ayurvedic formulations trusted by thousands of patients worldwide.</p>
        </div>

        {loading ? (
          <div className="loading-spinner">Loading bestsellers...</div>
        ) : (
          <>
            <div className="products-grid-home">
              {products.map((product) => (
                <div className="product-card-home" key={product._id || product.name}>
                  <div className="prod-img-box">
                    <img src={product.image} alt={product.name} />
                    <span className="category-tag-home">{product.category}</span>
                  </div>
                  <div className="prod-details">
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <div className="prod-price-row">
                      <span className="price">₹{product.price}</span>
                      <button className="inquire-link-btn" onClick={() => addToCart(product)}>
                        Add to Cart <ShoppingCart size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="view-all-wrapper">
              <Link to="/product" className="btn btn-secondary">
                View All Remedies <ArrowRight size={18} />
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default PopularProducts;
