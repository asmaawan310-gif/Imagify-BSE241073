const express = require('express');
const cors = require('cors');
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

app.listen(PORT, () => {
  console.log(`Imagify Server running on port ${PORT}`);
});