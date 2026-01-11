import express from 'express';
import cors from 'cors';
import morgan from 'morgan';

import connectDB from './src/config/db.config.js';
import authRoutes from './src/routes/auth.route.js';
import userRoutes from './src/routes/users.route.js';

const app = express();

connectDB();

const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});