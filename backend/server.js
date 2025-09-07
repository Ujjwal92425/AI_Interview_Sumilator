
require("dotenv").config();
const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const aiRoutes = require('./routes/aiRoutes');
const authRoutes = require('./routes/AuthRoutes');

const cors = require('cors');
dotenv.config();
console.log("ENV LOADED:", process.env.OPENAI_API_KEY ? "Yes" : "No");


const app = express();
app.use(cors());
app.use(express.json());
mongoose
  .connect(process.env.MONGO_URI, {
    
  })
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('MongoDB connection error:', err));


app.use('/api/ai', aiRoutes);
app.use('/api/auth', authRoutes);


app.get('/', (req, res) => {
  res.send('Welcome to the MockAI Backend!');
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});