import React, { useContext, useState } from 'react';
import axios from 'axios';
import { X, Plus, Minus, Trash2, CreditCard, Smartphone, CheckCircle, ShoppingBag } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import './CartDrawer.css';

const CartDrawer = () => {
  const { 
    cart, 
    removeFromCart, 
    updateQuantity, 
    clearCart, 
    cartTotal, 
    isCartOpen, 
    setIsCartOpen 
  } = useContext(CartContext);

  const [checkoutStep, setCheckoutStep] = useState('cart'); // cart -> form -> gateway -> success
  const [submitting, setSubmitting] = useState(false);
  const [orderResult, setOrderResult] = useState(null);

  // Billing Form State
  const [billingForm, setBillingForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });

  // Gateway Simulation State
  const [paymentMethod, setPaymentMethod] = useState('upi'); // upi -> card -> netbanking
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  if (!isCartOpen) return null;

  const handleInputChange = (e) => {
    setBillingForm({ ...billingForm, [e.target.name]: e.target.value });
  };

  const handleGoToForm = () => {
    if (cart.length === 0) return;
    setCheckoutStep('form');
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setCheckoutStep('gateway');
  };

  const handleProcessPayment = async () => {
    setSubmitting(true);
    // Simulate gateway network processing latency
    setTimeout(async () => {
      try {
        const orderData = {
          customerName: billingForm.name,
          email: billingForm.email,
          phone: billingForm.phone,
          address: billingForm.address,
          items: cart.map((item) => ({
            productId: item._id,
            name: item.name,
            price: item.price,
            quantity: item.quantity
          })),
          totalAmount: cartTotal
        };

        const response = await axios.post('http://localhost:5000/api/orders', orderData);
        setOrderResult(response.data.data);
        clearCart();
        setCheckoutStep('success');
      } catch (err) {
        console.error('Error placing order:', err);
      } finally {
        setSubmitting(false);
      }
    }, 2000);
  };

  return (
    <div className="cart-drawer-overlay animate-fade-in" onClick={() => setIsCartOpen(false)}>
      <div className="cart-drawer-container animate-slide-in" onClick={(e) => e.stopPropagation()}>
        
        {/* Header */}
        <div className="drawer-header">
          <div className="title-row">
            <ShoppingBag className="icon-green" />
            <h2>{checkoutStep === 'cart' ? 'Shopping Cart' : checkoutStep === 'form' ? 'Checkout Details' : checkoutStep === 'gateway' ? 'Payment Gateway' : 'Order Placed!'}</h2>
          </div>
          <button className="close-btn" onClick={() => setIsCartOpen(false)}><X /></button>
        </div>

        {/* STEP 1: CART LISTING */}
        {checkoutStep === 'cart' && (
          <div className="drawer-body">
            {cart.length === 0 ? (
              <div className="empty-cart-view">
                <ShoppingBag size={80} className="empty-icon" />
                <h3>Your Cart is Empty</h3>
                <p>Add authentic Ayurvedic remedies to your cart to begin healing.</p>
                <button className="btn btn-primary" onClick={() => setIsCartOpen(false)}>Browse Remedies</button>
              </div>
            ) : (
              <div className="cart-items-wrapper">
                <div className="items-list">
                  {cart.map((item) => (
                    <div className="cart-item-card" key={item._id}>
                      <img src={item.image} alt={item.name} className="cart-thumb" />
                      <div className="cart-details">
                        <h4>{item.name}</h4>
                        <span className="price">₹{item.price}</span>
                        <div className="quantity-controls">
                          <button className="qty-btn" onClick={() => updateQuantity(item._id, item.quantity - 1)}><Minus size={12} /></button>
                          <span className="qty-num">{item.quantity}</span>
                          <button className="qty-btn" onClick={() => updateQuantity(item._id, item.quantity + 1)}><Plus size={12} /></button>
                        </div>
                      </div>
                      <button className="remove-item-btn" onClick={() => removeFromCart(item._id)}><Trash2 size={16} /></button>
                    </div>
                  ))}
                </div>

                <div className="cart-summary-box">
                  <div className="summary-row">
                    <span>Subtotal:</span>
                    <strong>₹{cartTotal}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Shipping:</span>
                    <strong className="shipping-free">FREE</strong>
                  </div>
                  <div className="summary-row total">
                    <span>Total Amount:</span>
                    <strong>₹{cartTotal}</strong>
                  </div>
                  <button className="btn btn-primary w-full mt-10" onClick={handleGoToForm}>
                    Proceed to Checkout
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP 2: BILLING FORM */}
        {checkoutStep === 'form' && (
          <div className="drawer-body">
            <form onSubmit={handleFormSubmit} className="checkout-form">
              <p className="step-desc">Provide your shipping address and contact details to deliver your order.</p>
              
              <div className="form-group">
                <label>Recipient Name</label>
                <input 
                  type="text" 
                  name="name" 
                  value={billingForm.name} 
                  onChange={handleInputChange} 
                  required 
                  placeholder="Enter recipient's full name" 
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input 
                  type="email" 
                  name="email" 
                  value={billingForm.email} 
                  onChange={handleInputChange} 
                  required 
                  placeholder="Enter email address" 
                />
              </div>

              <div className="form-group">
                <label>Mobile Number</label>
                <input 
                  type="tel" 
                  name="phone" 
                  value={billingForm.phone} 
                  onChange={handleInputChange} 
                  required 
                  placeholder="Enter 10-digit mobile number" 
                />
              </div>

              <div className="form-group">
                <label>Shipping Address</label>
                <textarea 
                  name="address" 
                  value={billingForm.address} 
                  onChange={handleInputChange} 
                  required 
                  rows="4" 
                  placeholder="Enter complete house no, street name, pincode, city, state"
                ></textarea>
              </div>

              <div className="checkout-summary">
                <div className="total-row">
                  <span>Payable Total:</span>
                  <strong>₹{cartTotal}</strong>
                </div>
              </div>

              <div className="form-action-row">
                <button type="button" className="btn btn-secondary-back" onClick={() => setCheckoutStep('cart')}>Back</button>
                <button type="submit" className="btn btn-primary">Process Payment</button>
              </div>
            </form>
          </div>
        )}

        {/* STEP 3: PAYMENT GATEWAY SIMULATION */}
        {checkoutStep === 'gateway' && (
          <div className="drawer-body">
            <div className="gateway-container">
              <div className="gateway-header-box">
                <CreditCard className="gateway-header-icon" />
                <h3>Secure Gateway Checkout</h3>
                <div className="pay-amount">Amount to Pay: <strong>₹{cartTotal}</strong></div>
              </div>

              {/* Payment Methods */}
              <div className="payment-methods-tabs">
                <button className={`method-tab ${paymentMethod === 'upi' ? 'active' : ''}`} onClick={() => setPaymentMethod('upi')}>
                  <Smartphone size={16} /> UPI / QR Pay
                </button>
                <button className={`method-tab ${paymentMethod === 'card' ? 'active' : ''}`} onClick={() => setPaymentMethod('card')}>
                  <CreditCard size={16} /> Cards
                </button>
              </div>

              {/* UPI PAY SECTION */}
              {paymentMethod === 'upi' && (
                <div className="payment-method-body animate-fade-in">
                  <p className="pay-desc text-center">Scan QR using GPay, PhonePe, Paytm or UPI App to Pay instantly.</p>
                  <div className="qr-box-wrapper text-center">
                    {/* Simulated Dynamic QR Code */}
                    <div className="simulated-qr">
                      <div className="qr-block">QR CODE</div>
                      <div className="qr-label">₹{cartTotal}</div>
                    </div>
                  </div>
                  <div className="form-group mt-15">
                    <label className="text-center">OR Enter UPI ID</label>
                    <input type="text" placeholder="name@upi" className="text-center-input" />
                  </div>
                </div>
              )}

              {/* CARD PAY SECTION */}
              {paymentMethod === 'card' && (
                <div className="payment-method-body animate-fade-in">
                  <div className="form-group">
                    <label>Cardholder Name</label>
                    <input type="text" placeholder="Name on Card" defaultValue={billingForm.name} />
                  </div>
                  <div className="form-group">
                    <label>Card Number</label>
                    <input 
                      type="text" 
                      placeholder="1234 5678 9101 1121" 
                      value={cardNumber} 
                      onChange={(e) => setCardNumber(e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim())} 
                      maxLength="19"
                    />
                  </div>
                  <div className="form-group-row">
                    <div className="form-group">
                      <label>Expiry Date</label>
                      <input 
                        type="text" 
                        placeholder="MM/YY" 
                        value={cardExpiry} 
                        onChange={(e) => setCardExpiry(e.target.value)} 
                        maxLength="5" 
                      />
                    </div>
                    <div className="form-group">
                      <label>CVV</label>
                      <input 
                        type="password" 
                        placeholder="***" 
                        value={cardCvv} 
                        onChange={(e) => setCardCvv(e.target.value)} 
                        maxLength="3" 
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="gateway-actions">
                <button type="button" className="btn btn-secondary-back w-full mt-10" onClick={() => setCheckoutStep('form')} disabled={submitting}>
                  Cancel Payment
                </button>
                <button type="button" className="btn btn-primary w-full mt-10 payment-process-btn" onClick={handleProcessPayment} disabled={submitting}>
                  {submitting ? (
                    <div className="loader-row">
                      <div className="dots-loader"></div>
                      <span>Verifying Payment...</span>
                    </div>
                  ) : (
                    `Authorize & Pay ₹${cartTotal}`
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: PAYMENT SUCCESS CONFORMATION */}
        {checkoutStep === 'success' && orderResult && (
          <div className="drawer-body">
            <div className="order-success-view text-center animate-fade-in">
              <CheckCircle size={80} className="success-icon-animated" />
              <h2>Payment Successful!</h2>
              <p className="congrat-text">Your order has been recorded and is currently being processed by our pharmacy.</p>
              
              <div className="order-details-box">
                <div className="box-row">
                  <span>Order ID:</span>
                  <strong>{orderResult._id}</strong>
                </div>
                <div className="box-row">
                  <span>Transaction ID:</span>
                  <strong>{orderResult.transactionId}</strong>
                </div>
                <div className="box-row">
                  <span>Paid Amount:</span>
                  <strong>₹{orderResult.totalAmount}</strong>
                </div>
                <div className="box-row">
                  <span>Delivery Address:</span>
                  <span className="addr">{orderResult.address}</span>
                </div>
              </div>

              <p className="estimate-text">Estimated delivery time: 3 - 5 business days.</p>
              <button className="btn btn-primary w-full mt-20" onClick={() => { setIsCartOpen(false); setCheckoutStep('cart'); }}>
                Continue Shopping
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default CartDrawer;
