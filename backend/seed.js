require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Stone = require('./models/Stone');
const Machine = require('./models/Machine');

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Stone.deleteMany({});
    await Machine.deleteMany({});

    // Create sample users
    const hashedPassword = await bcrypt.hash('password', 10);
    await User.insertMany([
      { username: 'student1', password: hashedPassword, email: 'student1@example.com', role: 'STUDENT' },
      { username: 'student2', password: hashedPassword, email: 'student2@example.com', role: 'STUDENT' },
      { username: 'dhobi1', password: hashedPassword, email: 'dhobi1@example.com', role: 'DHOBI' }
    ]);

    // Create stones
    await Stone.insertMany([
      { stoneNumber: 'S1', available: true },
      { stoneNumber: 'S2', available: true },
      { stoneNumber: 'S3', available: true },
      { stoneNumber: 'S4', available: true },
      { stoneNumber: 'S5', available: true },
      { stoneNumber: 'S6', available: true }
    ]);

    // Create machines
    await Machine.insertMany([
      { machineNumber: 'M1', available: true },
      { machineNumber: 'M2', available: true },
      { machineNumber: 'M3', available: true },
      { machineNumber: 'M4', available: true }
    ]);

    console.log('Database seeded successfully');
    console.log('Sample users:');
    console.log('- student1 / password');
    console.log('- student2 / password');
    console.log('- dhobi1 / password');
    
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedDatabase();
