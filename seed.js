/**
 * Database Seeder — populates MongoDB with sample projects.
 * Usage: npm run seed
 */
require('dotenv').config();
const mongoose = require('mongoose');
const Project = require('./server/models/Project');

const sampleProjects = [
  {
    title: 'E-Commerce Platform',
    description: 'A full-featured online store with cart, payments, and order tracking. Built with responsive design and real-time inventory management.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    category: 'Web App',
    featured: true,
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com'
  },
  {
    title: 'Task Management API',
    description: 'RESTful API with JWT authentication, role-based access control, and real-time notifications via WebSockets.',
    technologies: ['Express.js', 'MongoDB', 'JWT', 'Socket.io'],
    category: 'API',
    featured: true,
    githubUrl: 'https://github.com'
  },
  {
    title: 'Weather Dashboard',
    description: 'Real-time weather app with interactive maps, 7-day forecasts, and location-based alerts using OpenWeatherMap API.',
    technologies: ['JavaScript', 'CSS3', 'REST API', 'Chart.js'],
    category: 'Web App',
    featured: false,
    liveUrl: 'https://example.com'
  },
  {
    title: 'Fitness Tracker App',
    description: 'Cross-platform mobile app for tracking workouts, nutrition, and health metrics with beautiful data visualization.',
    technologies: ['React Native', 'Firebase', 'Redux'],
    category: 'Mobile App',
    featured: false,
    liveUrl: 'https://example.com'
  },
  {
    title: 'Sentiment Analysis Tool',
    description: 'NLP-powered tool that analyzes customer reviews and social media mentions for brand sentiment tracking.',
    technologies: ['Python', 'TensorFlow', 'Flask', 'NLP'],
    category: 'AI/ML',
    featured: true,
    githubUrl: 'https://github.com'
  },
  {
    title: 'Portfolio Website',
    description: 'This portfolio! Full-stack application with Express backend, MongoDB database, and modern glassmorphism UI.',
    technologies: ['HTML/CSS', 'JavaScript', 'Express', 'MongoDB'],
    category: 'Web App',
    featured: false,
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com'
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    await Project.deleteMany({});
    console.log('🗑️  Cleared existing projects');

    const created = await Project.insertMany(sampleProjects);
    console.log(`🌱 Seeded ${created.length} projects`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed failed:', error.message);
    process.exit(1);
  }
}

seed();
