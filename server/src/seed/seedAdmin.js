import dotenv from 'dotenv';
dotenv.config({ path: '../../.env' });

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    const exists = await User.findOne({ email: 'farmer@example.com' });
    if (exists) {
      console.log('Farmer already exists');
      process.exit(0);
    }

    const hashed = await bcrypt.hash('Farmer123!', 10);

    const admin = new User({
      name: 'Farmer',
      email: 'farmer@example.com',
      password: hashed,
      roles: [ 'user'],
    });

    await admin.save();

    console.log('Farmer created');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();
