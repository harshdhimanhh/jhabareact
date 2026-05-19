const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');

const Product = require('./models/Product');
const Treatment = require('./models/Treatment');
const Inquiry = require('./models/Inquiry');
const Category = require('./models/Category');
const Order = require('./models/Order');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Fallback JSON DB File Path
const JSON_DB_PATH = path.join(__dirname, 'db.json');

// Initialize Fallback JSON DB if not exists
const initialData = {
  categories: [
    { _id: "c1", name: "Digestive Care", description: "Remedies for stomach, metabolic, and liver wellness." },
    { _id: "c2", name: "Rejuvenation", description: "Formulations to recover energy, vitality, and stress relief." },
    { _id: "c3", name: "Immunity", description: "Traditional immunity builders and wellness tonics." },
    { _id: "c4", name: "Daily Wellness", description: "Daily herbal supplements and health elixirs." }
  ],
  products: [
    {
      _id: "p1",
      name: 'Triphala Churna',
      description: 'An ancient herbal formulation for digestive health and complete body rejuvenation.',
      price: 299,
      category: 'Digestive Care',
      image: '/ayurveda_herbs.jpg'
    },
    {
      _id: "p2",
      name: 'Ashwagandha Tablets',
      description: 'Premium organic Ashwagandha to relieve stress, boost energy levels, and enhance vitality.',
      price: 450,
      category: 'Rejuvenation',
      image: '/ayurveda_herbs.jpg'
    },
    {
      _id: "p3",
      name: 'Chyawanprash Special',
      description: 'Traditional immunity booster rich in Vitamin C, Amla, and 40+ exotic herbs.',
      price: 350,
      category: 'Immunity',
      image: '/ayurveda_herbs.jpg'
    },
    {
      _id: "p4",
      name: 'Anu Tailam (Nasal Drops)',
      description: 'Ayurvedic oil for nasal administration, effective for sinusitis, headache, and hair health.',
      price: 150,
      category: 'Daily Wellness',
      image: '/ayurveda_herbs.jpg'
    }
  ],
  treatments: [
    {
      _id: "t1",
      title: 'Consultation',
      description: 'Expert Ayurvedic consultations: Personalized guidance for holistic wellness, tailored to your unique constitution and health needs.',
      image: '/ayurveda_hero.jpg'
    },
    {
      _id: "t2",
      title: 'Ayurvedic Massage',
      description: 'Experience rejuvenation through ancient techniques, promoting relaxation, balance, and vitality for holistic well-being.',
      image: '/ayurveda_massage.jpg'
    },
    {
      _id: "t3",
      title: 'Herbal Medicine',
      description: 'Explore the power of nature\'s remedies with our herbal medicine selection for holistic healing solutions.',
      image: '/ayurveda_herbs.jpg'
    },
    {
      _id: "t4",
      title: 'Yoga and Meditation',
      description: 'Cultivate inner peace, strength, and mindfulness through ancient practices for holistic well-being.',
      image: '/ayurveda_hero.jpg'
    },
    {
      _id: "t5",
      title: 'Detoxification',
      description: 'Cleanse your body naturally, promoting wellness, vitality, and rejuvenation through Ayurvedic purification methods.',
      image: '/ayurveda_herbs.jpg'
    },
    {
      _id: "t6",
      title: 'Specialized Treatments',
      description: 'Tailored Ayurvedic therapies designed to address individual health needs for holistic healing and wellness.',
      image: '/ayurveda_massage.jpg'
    }
  ],
  inquiries: [],
  orders: [],
  banners: [
    {
      _id: "b1",
      title: "Monsoon Wellness & Immunity Campaign",
      subtitle: "Flat 20% Off Natural Elixirs",
      description: "Recharge your cells with traditional Panchakarma therapies and hand-picked immune-boosting organic formulations.",
      image: "/ayurveda_massage.jpg",
      buttonText: "Explore Remedies",
      buttonLink: "/product"
    }
  ]
};

// Force initialize database elements if file is legacy
const ensureDatabaseFormat = () => {
  if (!fs.existsSync(JSON_DB_PATH)) {
    fs.writeFileSync(JSON_DB_PATH, JSON.stringify(initialData, null, 2));
    return;
  }
  try {
    const data = JSON.parse(fs.readFileSync(JSON_DB_PATH, 'utf8'));
    let altered = false;
    if (!data.categories) {
      data.categories = initialData.categories;
      altered = true;
    }
    if (!data.orders) {
      data.orders = [];
      altered = true;
    }
    if (!data.banners) {
      data.banners = initialData.banners;
      altered = true;
    }
    if (altered) {
      fs.writeFileSync(JSON_DB_PATH, JSON.stringify(data, null, 2));
    }
  } catch (err) {
    fs.writeFileSync(JSON_DB_PATH, JSON.stringify(initialData, null, 2));
  }
};

ensureDatabaseFormat();

// Read from JSON DB
const readJsonDb = () => {
  try {
    const data = fs.readFileSync(JSON_DB_PATH, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    return initialData;
  }
};

// Write to JSON DB
const writeJsonDb = (data) => {
  fs.writeFileSync(JSON_DB_PATH, JSON.stringify(data, null, 2));
};

// MongoDB Connection with state tracking
let isMongoConnected = false;
const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/jhaba_ayurveda';

mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 })
  .then(async () => {
    console.log('Connected to MongoDB successfully.');
    isMongoConnected = true;
    
    // Seed Mongo Categories if empty
    try {
      const count = await Category.countDocuments();
      if (count === 0) {
        await Category.insertMany(initialData.categories.map(({_id, ...c}) => c));
        console.log('Seeded Mongo Categories.');
      }
    } catch (e) {
      console.error(e);
    }
  })
  .catch((err) => {
    console.log('MongoDB not running. Backend will seamlessly run in Hybrid JSON Database Mode.');
    isMongoConnected = false;
  });

// CATEGORIES API
app.get('/api/categories', async (req, res) => {
  if (isMongoConnected) {
    try {
      const categories = await Category.find({});
      return res.json(categories);
    } catch (error) {
      // Fallback
    }
  }
  const db = readJsonDb();
  res.json(db.categories);
});

app.post('/api/categories', async (req, res) => {
  if (isMongoConnected) {
    try {
      const category = new Category(req.body);
      await category.save();
      return res.status(201).json(category);
    } catch (error) {
      // Fallback
    }
  }
  const db = readJsonDb();
  const newCat = { _id: 'c_' + Date.now(), ...req.body };
  db.categories.push(newCat);
  writeJsonDb(db);
  res.status(201).json(newCat);
});

app.put('/api/categories/:id', async (req, res) => {
  const id = req.params.id;
  if (isMongoConnected && id.length === 24) {
    try {
      const category = await Category.findByIdAndUpdate(id, req.body, { new: true });
      if (category) return res.json(category);
    } catch (error) {
      // Fallback
    }
  }
  const db = readJsonDb();
  const idx = db.categories.findIndex(c => c._id === id);
  if (idx !== -1) {
    db.categories[idx] = { ...db.categories[idx], ...req.body };
    writeJsonDb(db);
    return res.json(db.categories[idx]);
  }
  res.status(404).json({ message: 'Category not found' });
});

app.delete('/api/categories/:id', async (req, res) => {
  const id = req.params.id;
  if (isMongoConnected && id.length === 24) {
    try {
      await Category.findByIdAndDelete(id);
      return res.json({ message: 'Category deleted successfully' });
    } catch (error) {
      // Fallback
    }
  }
  const db = readJsonDb();
  db.categories = db.categories.filter(c => c._id !== id);
  writeJsonDb(db);
  res.json({ message: 'Category deleted successfully' });
});

// PRODUCTS API
app.get('/api/products', async (req, res) => {
  if (isMongoConnected) {
    try {
      const products = await Product.find({});
      return res.json(products);
    } catch (error) {
      // Fallback
    }
  }
  const db = readJsonDb();
  res.json(db.products);
});

app.post('/api/products', async (req, res) => {
  if (isMongoConnected) {
    try {
      const product = new Product(req.body);
      await product.save();
      return res.status(201).json(product);
    } catch (error) {
      // Fallback
    }
  }
  const db = readJsonDb();
  const newProduct = { _id: 'p_' + Date.now(), ...req.body };
  db.products.push(newProduct);
  writeJsonDb(db);
  res.status(201).json(newProduct);
});

app.put('/api/products/:id', async (req, res) => {
  const id = req.params.id;
  if (isMongoConnected && id.length === 24) {
    try {
      const product = await Product.findByIdAndUpdate(id, req.body, { new: true });
      if (product) return res.json(product);
    } catch (error) {
      // Fallback
    }
  }
  const db = readJsonDb();
  const idx = db.products.findIndex(p => p._id === id);
  if (idx !== -1) {
    db.products[idx] = { ...db.products[idx], ...req.body };
    writeJsonDb(db);
    return res.json(db.products[idx]);
  }
  res.status(404).json({ message: 'Product not found' });
});

app.delete('/api/products/:id', async (req, res) => {
  const id = req.params.id;
  if (isMongoConnected && id.length === 24) {
    try {
      await Product.findByIdAndDelete(id);
      return res.json({ message: 'Product deleted successfully' });
    } catch (error) {
      // Fallback
    }
  }
  const db = readJsonDb();
  db.products = db.products.filter(p => p._id !== id);
  writeJsonDb(db);
  res.json({ message: 'Product deleted successfully' });
});

// TREATMENTS API
app.get('/api/treatments', async (req, res) => {
  if (isMongoConnected) {
    try {
      const treatments = await Treatment.find({});
      return res.json(treatments);
    } catch (error) {
      // Fallback
    }
  }
  const db = readJsonDb();
  res.json(db.treatments);
});

app.post('/api/treatments', async (req, res) => {
  if (isMongoConnected) {
    try {
      const treatment = new Treatment(req.body);
      await treatment.save();
      return res.status(201).json(treatment);
    } catch (error) {
      // Fallback
    }
  }
  const db = readJsonDb();
  const newTreatment = { _id: 't_' + Date.now(), ...req.body };
  db.treatments.push(newTreatment);
  writeJsonDb(db);
  res.status(201).json(newTreatment);
});

app.put('/api/treatments/:id', async (req, res) => {
  const id = req.params.id;
  if (isMongoConnected && id.length === 24) {
    try {
      const treatment = await Treatment.findByIdAndUpdate(id, req.body, { new: true });
      if (treatment) return res.json(treatment);
    } catch (error) {
      // Fallback
    }
  }
  const db = readJsonDb();
  const idx = db.treatments.findIndex(t => t._id === id);
  if (idx !== -1) {
    db.treatments[idx] = { ...db.treatments[idx], ...req.body };
    writeJsonDb(db);
    return res.json(db.treatments[idx]);
  }
  res.status(404).json({ message: 'Treatment not found' });
});

app.delete('/api/treatments/:id', async (req, res) => {
  const id = req.params.id;
  if (isMongoConnected && id.length === 24) {
    try {
      await Treatment.findByIdAndDelete(id);
      return res.json({ message: 'Treatment deleted successfully' });
    } catch (error) {
      // Fallback
    }
  }
  const db = readJsonDb();
  db.treatments = db.treatments.filter(t => t._id !== id);
  writeJsonDb(db);
  res.json({ message: 'Treatment deleted successfully' });
});

// INQUIRIES API
app.post('/api/inquiries', async (req, res) => {
  if (isMongoConnected) {
    try {
      const inquiry = new Inquiry(req.body);
      await inquiry.save();
      return res.status(201).json({ success: true, message: 'Inquiry submitted successfully!', data: inquiry });
    } catch (error) {
      // Fallback
    }
  }
  const db = readJsonDb();
  const newInquiry = { _id: 'i_' + Date.now(), createdAt: new Date().toISOString(), ...req.body };
  db.inquiries.unshift(newInquiry);
  writeJsonDb(db);
  res.status(201).json({ success: true, message: 'Inquiry submitted successfully!', data: newInquiry });
});

app.get('/api/inquiries', async (req, res) => {
  if (isMongoConnected) {
    try {
      const inquiries = await Inquiry.find({}).sort({ createdAt: -1 });
      return res.json(inquiries);
    } catch (error) {
      // Fallback
    }
  }
  const db = readJsonDb();
  res.json(db.inquiries);
});

// ORDERS API
app.get('/api/orders', async (req, res) => {
  if (isMongoConnected) {
    try {
      const orders = await Order.find({}).sort({ createdAt: -1 });
      return res.json(orders);
    } catch (err) {
      // Fallback
    }
  }
  const db = readJsonDb();
  res.json(db.orders || []);
});

app.post('/api/orders', async (req, res) => {
  const transactionId = 'TXN_' + Math.random().toString(36).substr(2, 9).toUpperCase();
  const orderData = { ...req.body, transactionId, paymentStatus: 'Paid', orderStatus: 'Processing' };

  if (isMongoConnected) {
    try {
      const order = new Order(orderData);
      await order.save();
      return res.status(201).json({ success: true, message: 'Order placed successfully!', data: order });
    } catch (err) {
      // Fallback
    }
  }
  const db = readJsonDb();
  const newOrder = { _id: 'o_' + Date.now(), createdAt: new Date().toISOString(), ...orderData };
  if (!db.orders) db.orders = [];
  db.orders.unshift(newOrder);
  writeJsonDb(db);
  res.status(201).json({ success: true, message: 'Order placed successfully!', data: newOrder });
});

app.put('/api/orders/:id', async (req, res) => {
  const id = req.params.id;
  if (isMongoConnected && id.length === 24) {
    try {
      const order = await Order.findByIdAndUpdate(id, req.body, { new: true });
      if (order) return res.json(order);
    } catch (err) {
      // Fallback
    }
  }
  const db = readJsonDb();
  const idx = db.orders.findIndex(o => o._id === id);
  if (idx !== -1) {
    db.orders[idx] = { ...db.orders[idx], ...req.body };
    writeJsonDb(db);
    return res.json(db.orders[idx]);
  }
  res.status(404).json({ message: 'Order not found' });
});

app.delete('/api/orders/:id', async (req, res) => {
  const id = req.params.id;
  if (isMongoConnected && id.length === 24) {
    try {
      await Order.findByIdAndDelete(id);
      return res.json({ message: 'Order deleted successfully' });
    } catch (err) {
      // Fallback
    }
  }
  const db = readJsonDb();
  db.orders = db.orders.filter(o => o._id !== id);
  writeJsonDb(db);
  res.json({ message: 'Order deleted successfully' });
});

// BANNERS API
app.get('/api/banners', (req, res) => {
  const db = readJsonDb();
  res.json(db.banners || []);
});

app.post('/api/banners', (req, res) => {
  const db = readJsonDb();
  if (!db.banners) db.banners = [];
  const newBanner = { _id: 'b_' + Date.now(), ...req.body };
  db.banners.push(newBanner);
  writeJsonDb(db);
  res.status(201).json(newBanner);
});

app.put('/api/banners/:id', (req, res) => {
  const id = req.params.id;
  const db = readJsonDb();
  if (!db.banners) db.banners = [];
  const idx = db.banners.findIndex(b => b._id === id);
  if (idx !== -1) {
    db.banners[idx] = { ...db.banners[idx], ...req.body };
    writeJsonDb(db);
    return res.json(db.banners[idx]);
  }
  res.status(404).json({ message: 'Banner not found' });
});

app.delete('/api/banners/:id', (req, res) => {
  const id = req.params.id;
  const db = readJsonDb();
  if (!db.banners) db.banners = [];
  db.banners = db.banners.filter(b => b._id !== id);
  writeJsonDb(db);
  res.json({ message: 'Banner deleted successfully' });
});

// PORT
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend hybrid server running on port ${PORT}`));
