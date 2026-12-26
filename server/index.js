const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

app.use(cors({
  origin: 'http://localhost:5173'
}));

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Imagify Backend is Running Successfully!');
});

const PORT = process.env.PORT || 4000;

mongoose.connect(process.env.MONGODB_URI, {
  dbName: 'imagify'
})
.then(() => {
  console.log('MongoDB Connected Successfully!');

  app.listen(PORT, () => {
    console.log(`Imagify Server running on port ${PORT}`);
  });
})
.catch((error) => {
  console.log('MongoDB Connection Failed:', error.message);
});