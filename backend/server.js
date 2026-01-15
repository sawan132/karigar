const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/database');
const documentVerificationRoutes = require('./routes/documentVerificationRoutes');
const authRoutes = require('./routes/authRoutes');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Karigar Backend API' });
});

// Authentication Routes
app.use('/api/auth', authRoutes);

// Document Verification Routes
app.use('/api/documents', documentVerificationRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: err.message || 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
