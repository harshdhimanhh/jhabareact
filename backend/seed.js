const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const Treatment = require('./models/Treatment');

dotenv.config();

const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/jhaba_ayurveda';

const seedProducts = [
  {
    name: 'Triphala Churna',
    description: 'An ancient herbal formulation for digestive health and complete body rejuvenation.',
    price: 299,
    category: 'Digestive Care',
    image: '/ayurveda_herbs.jpg'
  },
  {
    name: 'Ashwagandha Tablets',
    description: 'Premium organic Ashwagandha to relieve stress, boost energy levels, and enhance vitality.',
    price: 450,
    category: 'Rejuvenation',
    image: '/ayurveda_herbs.jpg'
  },
  {
    name: 'Chyawanprash Special',
    description: 'Traditional immunity booster rich in Vitamin C, Amla, and 40+ exotic herbs.',
    price: 350,
    category: 'Immunity',
    image: '/ayurveda_herbs.jpg'
  },
  {
    name: 'Anu Tailam (Nasal Drops)',
    description: 'Ayurvedic oil for nasal administration, effective for sinusitis, headache, and hair health.',
    price: 150,
    category: 'Daily Wellness',
    image: '/ayurveda_herbs.jpg'
  }
];

const seedTreatments = [
  {
    title: 'Consultation',
    description: 'Expert Ayurvedic consultations: Personalized guidance for holistic wellness, tailored to your unique constitution and health needs.',
    image: '/ayurveda_hero.jpg'
  },
  {
    title: 'Ayurvedic Massage',
    description: 'Experience rejuvenation through ancient techniques, promoting relaxation, balance, and vitality for holistic well-being.',
    image: '/ayurveda_massage.jpg'
  },
  {
    title: 'Herbal Medicine',
    description: 'Explore the power of nature\'s remedies with our herbal medicine selection for holistic healing solutions.',
    image: '/ayurveda_herbs.jpg'
  },
  {
    title: 'Yoga and Meditation',
    description: 'Cultivate inner peace, strength, and mindfulness through ancient practices for holistic well-being.',
    image: '/ayurveda_hero.jpg'
  },
  {
    title: 'Detoxification',
    description: 'Cleanse your body naturally, promoting wellness, vitality, and rejuvenation through Ayurvedic purification methods.',
    image: '/ayurveda_herbs.jpg'
  },
  {
    title: 'Specialized Treatments',
    description: 'Tailored Ayurvedic therapies designed to address individual health needs for holistic healing and wellness.',
    image: '/ayurveda_massage.jpg'
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB for seeding...');

    await Product.deleteMany({});
    await Product.insertMany(seedProducts);
    console.log('Successfully seeded Products!');

    await Treatment.deleteMany({});
    await Treatment.insertMany(seedTreatments);
    console.log('Successfully seeded Treatments!');

    mongoose.connection.close();
    console.log('Database connection closed.');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
