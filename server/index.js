const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const authRoutes = require('./routes/auth');

const app = express();

app.use(cors({
  origin: 'http://localhost:5173'
}));

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Imagify Backend is Running Successfully!');
});

app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 4000;

mongoose.connect(process.env.MONGODB_URI, {
  dbName: 'imagify'
})
.then(() => {
  console.log('MongoDB Connected Successfully!');

  app.listen(PORT, () => {
    console.log(`Imagify Server running on port ${PORT}`);
    console.log('Authentication APIs are ready!');
  });
})
.catch((error) => {
  console.log('MongoDB Connection Failed:', error.message);
});