import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ShoppingBag, HeartPulse, Mail, Plus, Trash2, Edit3, CheckCircle, Tag, Package, Clock, ShieldCheck, Image, LogOut, Key } from 'lucide-react';
import './Admin.css';

const Admin = () => {
  // Authentication states
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);

  // Tab State
  const [activeTab, setActiveTab] = useState('products');

  // Database Data States
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [treatments, setTreatments] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [orders, setOrders] = useState([]);
  const [banners, setBanners] = useState([]);
  
  // Loading states
  const [loading, setLoading] = useState(true);

  // Form Modals State
  const [showProductModal, setShowProductModal] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showTreatmentModal, setShowTreatmentModal] = useState(false);
  const [showBannerModal, setShowBannerModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  // Forms data
  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    image: '/ayurveda_herbs.jpg'
  });

  const [categoryForm, setCategoryForm] = useState({
    name: '',
    description: ''
  });

  const [treatmentForm, setTreatmentForm] = useState({
    title: '',
    description: '',
    image: '/ayurveda_hero.jpg'
  });

  const [bannerForm, setBannerForm] = useState({
    title: '',
    subtitle: '',
    description: '',
    image: '/ayurveda_massage.jpg',
    buttonText: 'Shop Remedies',
    buttonLink: '/product'
  });

  useEffect(() => {
    // Check local session
    const isAuth = sessionStorage.getItem('adminAuth');
    if (isAuth === 'true') {
      setIsAuthenticated(true);
      fetchData();
    }
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [prodsRes, catsRes, treatsRes, inqsRes, ordersRes, bannersRes] = await Promise.all([
        axios.get('http://localhost:5000/api/products'),
        axios.get('http://localhost:5000/api/categories'),
        axios.get('http://localhost:5000/api/treatments'),
        axios.get('http://localhost:5000/api/inquiries'),
        axios.get('http://localhost:5000/api/orders'),
        axios.get('http://localhost:5000/api/banners')
      ]);
      setProducts(prodsRes.data);
      setCategories(catsRes.data);
      setTreatments(treatsRes.data);
      setInquiries(inqsRes.data);
      setOrders(ordersRes.data);
      setBanners(bannersRes.data);
    } catch (err) {
      console.error('Error fetching admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  // ADMIN LOGIN SUBMISSION
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setAuthSubmitting(true);
    setLoginError('');

    setTimeout(() => {
      if (loginForm.username === 'admin' && loginForm.password === 'admin') {
        sessionStorage.setItem('adminAuth', 'true');
        setIsAuthenticated(true);
        fetchData();
      } else {
        setLoginError('Invalid admin username or password. (Hint: use admin / admin)');
      }
      setAuthSubmitting(false);
    }, 800);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('adminAuth');
    setIsAuthenticated(false);
    setLoginForm({ username: '', password: '' });
  };

  // PRODUCT CRUD
  const handleProductSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingItem) {
        await axios.put(`http://localhost:5000/api/products/${editingItem._id}`, productForm);
      } else {
        await axios.post('http://localhost:5000/api/products', productForm);
      }
      setShowProductModal(false);
      setEditingItem(null);
      setProductForm({ name: '', description: '', price: '', category: '', image: '/ayurveda_herbs.jpg' });
      fetchData();
    } catch (err) {
      console.error('Error saving product:', err);
    }
  };

  const handleProductDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await axios.delete(`http://localhost:5000/api/products/${id}`);
        fetchData();
      } catch (err) {
        console.error('Error deleting product:', err);
      }
    }
  };

  const handleEditProductOpen = (prod) => {
    setEditingItem(prod);
    setProductForm({
      name: prod.name,
      description: prod.description,
      price: prod.price,
      category: prod.category,
      image: prod.image
    });
    setShowProductModal(true);
  };

  // CATEGORY CRUD
  const handleCategorySubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingItem) {
        await axios.put(`http://localhost:5000/api/categories/${editingItem._id}`, categoryForm);
      } else {
        await axios.post('http://localhost:5000/api/categories', categoryForm);
      }
      setShowCategoryModal(false);
      setEditingItem(null);
      setCategoryForm({ name: '', description: '' });
      fetchData();
    } catch (err) {
      console.error('Error saving category:', err);
    }
  };

  const handleCategoryDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this category? Products linked to this will need update.')) {
      try {
        await axios.delete(`http://localhost:5000/api/categories/${id}`);
        fetchData();
      } catch (err) {
        console.error('Error deleting category:', err);
      }
    }
  };

  const handleEditCategoryOpen = (cat) => {
    setEditingItem(cat);
    setCategoryForm({
      name: cat.name,
      description: cat.description || ''
    });
    setShowCategoryModal(true);
  };

  // TREATMENT CRUD
  const handleTreatmentSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingItem) {
        await axios.put(`http://localhost:5000/api/treatments/${editingItem._id}`, treatmentForm);
      } else {
        await axios.post('http://localhost:5000/api/treatments', treatmentForm);
      }
      setShowTreatmentModal(false);
      setEditingItem(null);
      setTreatmentForm({ title: '', description: '', image: '/ayurveda_hero.jpg' });
      fetchData();
    } catch (err) {
      console.error('Error saving treatment:', err);
    }
  };

  const handleTreatmentDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this treatment?')) {
      try {
        await axios.delete(`http://localhost:5000/api/treatments/${id}`);
        fetchData();
      } catch (err) {
        console.error('Error deleting treatment:', err);
      }
    }
  };

  const handleEditTreatmentOpen = (treat) => {
    setEditingItem(treat);
    setTreatmentForm({
      title: treat.title,
      description: treat.description,
      image: treat.image
    });
    setShowTreatmentModal(true);
  };

  // BANNERS CRUD
  const handleBannerSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingItem) {
        await axios.put(`http://localhost:5000/api/banners/${editingItem._id}`, bannerForm);
      } else {
        await axios.post('http://localhost:5000/api/banners', bannerForm);
      }
      setShowBannerModal(false);
      setEditingItem(null);
      setBannerForm({ title: '', subtitle: '', description: '', image: '/ayurveda_massage.jpg', buttonText: 'Shop Remedies', buttonLink: '/product' });
      fetchData();
    } catch (err) {
      console.error('Error saving banner:', err);
    }
  };

  const handleBannerDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this promotional banner?')) {
      try {
        await axios.delete(`http://localhost:5000/api/banners/${id}`);
        fetchData();
      } catch (err) {
        console.error('Error deleting banner:', err);
      }
    }
  };

  const handleEditBannerOpen = (bann) => {
    setEditingItem(bann);
    setBannerForm({
      title: bann.title,
      subtitle: bann.subtitle || '',
      description: bann.description || '',
      image: bann.image,
      buttonText: bann.buttonText || 'Shop Remedies',
      buttonLink: bann.buttonLink || '/product'
    });
    setShowBannerModal(true);
  };

  // ORDER ACTIONS
  const handleOrderStatusUpdate = async (id, newStatus) => {
    try {
      await axios.put(`http://localhost:5000/api/orders/${id}`, { orderStatus: newStatus });
      fetchData();
    } catch (err) {
      console.error('Error updating order status:', err);
    }
  };

  const handleOrderDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this order record?')) {
      try {
        await axios.delete(`http://localhost:5000/api/orders/${id}`);
        fetchData();
      } catch (err) {
        console.error('Error deleting order record:', err);
      }
    }
  };

  // AUTHENTICATION SCREEN RENDERING
  if (!isAuthenticated) {
    return (
      <div className="admin-login-wrapper">
        <div className="login-card">
          <div className="login-logo-box">
            <Key size={36} className="logo-icon-gold" />
            <h2>Jabha Ayurveda</h2>
            <p className="subtitle">Clinical Admin Dashboard Login</p>
          </div>

          {loginError && <div className="alert-login-error">{loginError}</div>}

          <form onSubmit={handleLoginSubmit}>
            <div className="form-group">
              <label>Admin Username</label>
              <input 
                type="text" 
                value={loginForm.username} 
                onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                required 
                placeholder="Enter username" 
                autoComplete="off"
              />
            </div>

            <div className="form-group">
              <label>Secret Password</label>
              <input 
                type="password" 
                value={loginForm.password} 
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                required 
                placeholder="Enter password"
              />
            </div>

            <button type="submit" className="btn btn-primary btn-login w-full" disabled={authSubmitting}>
              {authSubmitting ? 'Authenticating Gateway...' : 'Unlock Panel'}
            </button>
          </form>

          <div className="login-hints">
            <p><strong>Demo Mode Credentials:</strong></p>
            <p>Username: <code>admin</code> | Password: <code>admin</code></p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard-wrapper">
      <section className="page-banner">
        <div className="container">
          <h1>Admin Control Panel</h1>
          <p>Manage Products, Live Orders, Banners, Treatments and Inquiries</p>
        </div>
      </section>

      <section className="admin-content section-padding">
        <div className="container admin-grid">
          
          {/* Sidebar */}
          <aside className="admin-sidebar">
            <button 
              className={`sidebar-tab ${activeTab === 'products' ? 'active' : ''}`}
              onClick={() => setActiveTab('products')}
            >
              <ShoppingBag size={20} />
              <span>Products ({products.length})</span>
            </button>

            <button 
              className={`sidebar-tab ${activeTab === 'categories' ? 'active' : ''}`}
              onClick={() => setActiveTab('categories')}
            >
              <Tag size={20} />
              <span>Categories ({categories.length})</span>
            </button>

            <button 
              className={`sidebar-tab ${activeTab === 'banners' ? 'active' : ''}`}
              onClick={() => setActiveTab('banners')}
            >
              <Image size={20} />
              <span>Promo Banners ({banners.length})</span>
            </button>

            <button 
              className={`sidebar-tab ${activeTab === 'orders' ? 'active' : ''}`}
              onClick={() => setActiveTab('orders')}
            >
              <Package size={20} />
              <span>Orders ({orders.length})</span>
            </button>
            
            <button 
              className={`sidebar-tab ${activeTab === 'treatments' ? 'active' : ''}`}
              onClick={() => setActiveTab('treatments')}
            >
              <HeartPulse size={20} />
              <span>Treatments ({treatments.length})</span>
            </button>

            <button 
              className={`sidebar-tab ${activeTab === 'inquiries' ? 'active' : ''}`}
              onClick={() => setActiveTab('inquiries')}
            >
              <Mail size={20} />
              <span>Inquiries ({inquiries.length})</span>
            </button>

            <div className="sidebar-divider"></div>
            
            <button className="sidebar-tab btn-logout" onClick={handleLogout}>
              <LogOut size={20} />
              <span>Lock Panel</span>
            </button>
          </aside>

          {/* Main Panel Content */}
          <main className="admin-main-panel">
            {loading ? (
              <div className="loading-spinner">Fetching Dashboard Data...</div>
            ) : (
              <>
                {/* PRODUCTS TAB */}
                {activeTab === 'products' && (
                  <div className="tab-content-panel">
                    <div className="panel-header">
                      <h2>Manage Products</h2>
                      <button className="btn btn-primary btn-add" onClick={() => { setEditingItem(null); setShowProductModal(true); }}>
                        <Plus size={18} /> Add Product
                      </button>
                    </div>

                    <div className="table-responsive">
                      <table className="admin-table">
                        <thead>
                          <tr>
                            <th>Image</th>
                            <th>Name</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {products.map((prod) => (
                            <tr key={prod._id}>
                              <td><img src={prod.image} alt={prod.name} className="table-thumb" /></td>
                              <td><strong>{prod.name}</strong></td>
                              <td><span className="badge">{prod.category}</span></td>
                              <td>₹{prod.price}</td>
                              <td>
                                <div className="action-btns">
                                  <button className="edit-btn" onClick={() => handleEditProductOpen(prod)}><Edit3 size={16} /></button>
                                  <button className="delete-btn" onClick={() => handleProductDelete(prod._id)}><Trash2 size={16} /></button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* CATEGORIES TAB */}
                {activeTab === 'categories' && (
                  <div className="tab-content-panel">
                    <div className="panel-header">
                      <h2>Manage Categories</h2>
                      <button className="btn btn-primary btn-add" onClick={() => { setEditingItem(null); setShowCategoryModal(true); }}>
                        <Plus size={18} /> Add Category
                      </button>
                    </div>

                    <div className="table-responsive">
                      <table className="admin-table">
                        <thead>
                          <tr>
                            <th>Name</th>
                            <th>Description</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {categories.map((cat) => (
                            <tr key={cat._id}>
                              <td><strong>{cat.name}</strong></td>
                              <td><p className="table-desc">{cat.description || 'No description'}</p></td>
                              <td>
                                <div className="action-btns">
                                  <button className="edit-btn" onClick={() => handleEditCategoryOpen(cat)}><Edit3 size={16} /></button>
                                  <button className="delete-btn" onClick={() => handleCategoryDelete(cat._id)}><Trash2 size={16} /></button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* BANNERS TAB */}
                {activeTab === 'banners' && (
                  <div className="tab-content-panel">
                    <div className="panel-header">
                      <h2>Manage Promotion Banners</h2>
                      <button className="btn btn-primary btn-add" onClick={() => { setEditingItem(null); setShowBannerModal(true); }}>
                        <Plus size={18} /> Add Banner
                      </button>
                    </div>

                    <div className="table-responsive">
                      <table className="admin-table">
                        <thead>
                          <tr>
                            <th>Banner Image</th>
                            <th>Title</th>
                            <th>Subtitle</th>
                            <th>Button Link</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {banners.map((bann) => (
                            <tr key={bann._id}>
                              <td><img src={bann.image} alt={bann.title} className="table-thumb" style={{ width: '90px' }} /></td>
                              <td><strong>{bann.title}</strong></td>
                              <td><span className="badge">{bann.subtitle}</span></td>
                              <td><code>{bann.buttonLink}</code></td>
                              <td>
                                <div className="action-btns">
                                  <button className="edit-btn" onClick={() => handleEditBannerOpen(bann)}><Edit3 size={16} /></button>
                                  <button className="delete-btn" onClick={() => handleBannerDelete(bann._id)}><Trash2 size={16} /></button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* ORDERS TAB */}
                {activeTab === 'orders' && (
                  <div className="tab-content-panel">
                    <div className="panel-header">
                      <h2>Customer Orders & Shipping Fulfillment</h2>
                    </div>

                    <div className="orders-list-admin">
                      {orders.length === 0 ? (
                        <p className="no-inquiries">No orders placed yet.</p>
                      ) : (
                        orders.map((order) => (
                          <div className="order-admin-card" key={order._id}>
                            <div className="order-admin-header">
                              <div>
                                <h3>Order #{order._id}</h3>
                                <span className="order-date"><Clock size={12} /> {new Date(order.createdAt).toLocaleString()}</span>
                              </div>
                              <div className="order-status-row">
                                <span className="badge-payment"><ShieldCheck size={14} /> Paid</span>
                                <span className={`badge-shipping ${order.orderStatus.toLowerCase()}`}>{order.orderStatus}</span>
                              </div>
                            </div>

                            <div className="order-admin-body">
                              <div className="order-billing-info">
                                <h4>Customer Billing & Shipping Details</h4>
                                <p><strong>Name:</strong> {order.customerName}</p>
                                <p><strong>Email:</strong> {order.email}</p>
                                <p><strong>Phone:</strong> {order.phone}</p>
                                <p><strong>Shipping Address:</strong> {order.address}</p>
                                <p><strong>Transaction ID:</strong> <code className="txn-code">{order.transactionId}</code></p>
                              </div>

                              <div className="order-items-info">
                                <h4>Items Purchased</h4>
                                <ul className="items-purchased-list">
                                  {order.items.map((item, idx) => (
                                    <li key={idx}>
                                      <span>{item.name} <strong>x {item.quantity}</strong></span>
                                      <strong>₹{item.price * item.quantity}</strong>
                                    </li>
                                  ))}
                                </ul>
                                <div className="order-admin-total">
                                  <span>Total Paid:</span>
                                  <strong>₹{order.totalAmount}</strong>
                                </div>
                              </div>
                            </div>

                            <div className="order-admin-actions">
                              <div className="status-change-box">
                                <label>Fulfillment Status:</label>
                                <select 
                                  value={order.orderStatus} 
                                  onChange={(e) => handleOrderStatusUpdate(order._id, e.target.value)}
                                  className="status-selector"
                                >
                                  <option value="Processing">Processing</option>
                                  <option value="Dispatched">Dispatched</option>
                                  <option value="Delivered">Delivered</option>
                                </select>
                              </div>

                              <button className="btn-delete-order" onClick={() => handleOrderDelete(order._id)}>
                                <Trash2 size={16} /> Delete Record
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}

                {/* TREATMENTS TAB */}
                {activeTab === 'treatments' && (
                  <div className="tab-content-panel">
                    <div className="panel-header">
                      <h2>Manage Treatments</h2>
                      <button className="btn btn-primary btn-add" onClick={() => { setEditingItem(null); setShowTreatmentModal(true); }}>
                        <Plus size={18} /> Add Treatment
                      </button>
                    </div>

                    <div className="table-responsive">
                      <table className="admin-table">
                        <thead>
                          <tr>
                            <th>Image</th>
                            <th>Title</th>
                            <th>Description</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {treatments.map((treat) => (
                            <tr key={treat._id}>
                              <td><img src={treat.image} alt={treat.title} className="table-thumb" /></td>
                              <td><strong>{treat.title}</strong></td>
                              <td><p className="table-desc">{treat.description}</p></td>
                              <td>
                                <div className="action-btns">
                                  <button className="edit-btn" onClick={() => handleEditTreatmentOpen(treat)}><Edit3 size={16} /></button>
                                  <button className="delete-btn" onClick={() => handleTreatmentDelete(treat._id)}><Trash2 size={16} /></button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* INQUIRIES TAB */}
                {activeTab === 'inquiries' && (
                  <div className="tab-content-panel">
                    <div className="panel-header">
                      <h2>Customer Inquiries</h2>
                    </div>

                    <div className="inquiries-list">
                      {inquiries.length === 0 ? (
                        <p className="no-inquiries">No inquiries received yet.</p>
                      ) : (
                        inquiries.map((inq) => (
                          <div className="inquiry-card" key={inq._id}>
                            <div className="inquiry-header">
                              <div>
                                <h4>{inq.name}</h4>
                                <span className="inq-time">{new Date(inq.createdAt).toLocaleString()}</span>
                              </div>
                              <span className="status-badge"><CheckCircle size={14} /> New</span>
                            </div>
                            <div className="inquiry-body">
                              <p><strong>Email:</strong> {inq.email}</p>
                              <p><strong>Phone:</strong> {inq.phone}</p>
                              <p className="inq-message"><strong>Message:</strong> {inq.message}</p>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </>
            )}
          </main>

        </div>
      </section>

      {/* Product Form Modal */}
      {showProductModal && (
        <div className="modal-backdrop">
          <div className="modal-content">
            <button className="close-btn" onClick={() => setShowProductModal(false)}>X</button>
            <h2>{editingItem ? 'Edit Product' : 'Add New Product'}</h2>
            
            <form onSubmit={handleProductSubmit}>
              <div className="form-group">
                <label>Product Name</label>
                <input 
                  type="text" 
                  value={productForm.name} 
                  onChange={(e) => setProductForm({...productForm, name: e.target.value})} 
                  required 
                />
              </div>

              <div className="form-group-row">
                <div className="form-group">
                  <label>Price (₹)</label>
                  <input 
                    type="number" 
                    value={productForm.price} 
                    onChange={(e) => setProductForm({...productForm, price: e.target.value})} 
                    required 
                  />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select 
                    value={productForm.category} 
                    onChange={(e) => setProductForm({...productForm, category: e.target.value})} 
                    required
                  >
                    <option value="">Select Category</option>
                    {categories.map((c) => (
                      <option key={c._id} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Product Description</label>
                <textarea 
                  value={productForm.description} 
                  onChange={(e) => setProductForm({...productForm, description: e.target.value})} 
                  required 
                  rows="3"
                ></textarea>
              </div>

              <div className="form-group">
                <label>Image Path (Preset standard image or enter custom)</label>
                <input 
                  type="text" 
                  value={productForm.image} 
                  onChange={(e) => setProductForm({...productForm, image: e.target.value})} 
                  required 
                />
              </div>

              <button type="submit" className="btn btn-primary w-full mt-10">
                {editingItem ? 'Save Changes' : 'Add Product'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Category Form Modal */}
      {showCategoryModal && (
        <div className="modal-backdrop">
          <div className="modal-content">
            <button className="close-btn" onClick={() => setShowCategoryModal(false)}>X</button>
            <h2>{editingItem ? 'Edit Category' : 'Add New Category'}</h2>
            
            <form onSubmit={handleCategorySubmit}>
              <div className="form-group">
                <label>Category Name</label>
                <input 
                  type="text" 
                  value={categoryForm.name} 
                  onChange={(e) => setCategoryForm({...categoryForm, name: e.target.value})} 
                  required 
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea 
                  value={categoryForm.description} 
                  onChange={(e) => setCategoryForm({...categoryForm, description: e.target.value})} 
                  rows="3"
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary w-full mt-10">
                {editingItem ? 'Save Changes' : 'Add Category'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Treatment Form Modal */}
      {showTreatmentModal && (
        <div className="modal-backdrop">
          <div className="modal-content">
            <button className="close-btn" onClick={() => setShowTreatmentModal(false)}>X</button>
            <h2>{editingItem ? 'Edit Treatment' : 'Add New Treatment'}</h2>
            
            <form onSubmit={handleTreatmentSubmit}>
              <div className="form-group">
                <label>Treatment Title</label>
                <input 
                  type="text" 
                  value={treatmentForm.title} 
                  onChange={(e) => setTreatmentForm({...treatmentForm, title: e.target.value})} 
                  required 
                />
              </div>

              <div className="form-group">
                <label>Treatment Description</label>
                <textarea 
                  value={treatmentForm.description} 
                  onChange={(e) => setTreatmentForm({...treatmentForm, description: e.target.value})} 
                  required 
                  rows="4"
                ></textarea>
              </div>

              <div className="form-group">
                <label>Image Path</label>
                <input 
                  type="text" 
                  value={treatmentForm.image} 
                  onChange={(e) => setTreatmentForm({...treatmentForm, image: e.target.value})} 
                  required 
                />
              </div>

              <button type="submit" className="btn btn-primary w-full mt-10">
                {editingItem ? 'Save Changes' : 'Add Treatment'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Banner Form Modal */}
      {showBannerModal && (
        <div className="modal-backdrop">
          <div className="modal-content">
            <button className="close-btn" onClick={() => setShowBannerModal(false)}>X</button>
            <h2>{editingItem ? 'Edit Promo Banner' : 'Add Promo Banner'}</h2>
            
            <form onSubmit={handleBannerSubmit}>
              <div className="form-group">
                <label>Banner Campaign Title</label>
                <input 
                  type="text" 
                  value={bannerForm.title} 
                  onChange={(e) => setBannerForm({...bannerForm, title: e.target.value})} 
                  required 
                />
              </div>

              <div className="form-group-row">
                <div className="form-group">
                  <label>Subtitle / Campaign Tag (e.g. Flat 20% Off)</label>
                  <input 
                    type="text" 
                    value={bannerForm.subtitle} 
                    onChange={(e) => setBannerForm({...bannerForm, subtitle: e.target.value})} 
                  />
                </div>
                <div className="form-group">
                  <label>Image Path</label>
                  <input 
                    type="text" 
                    value={bannerForm.image} 
                    onChange={(e) => setBannerForm({...bannerForm, image: e.target.value})} 
                    required 
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Campaign Short Description</label>
                <textarea 
                  value={bannerForm.description} 
                  onChange={(e) => setBannerForm({...bannerForm, description: e.target.value})} 
                  rows="2"
                ></textarea>
              </div>

              <div className="form-group-row">
                <div className="form-group">
                  <label>Button Text</label>
                  <input 
                    type="text" 
                    value={bannerForm.buttonText} 
                    onChange={(e) => setBannerForm({...bannerForm, buttonText: e.target.value})} 
                  />
                </div>
                <div className="form-group">
                  <label>Redirect Link (e.g. /product)</label>
                  <input 
                    type="text" 
                    value={bannerForm.buttonLink} 
                    onChange={(e) => setBannerForm({...bannerForm, buttonLink: e.target.value})} 
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-primary w-full mt-10">
                {editingItem ? 'Save Changes' : 'Save Promotional Banner'}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default Admin;
