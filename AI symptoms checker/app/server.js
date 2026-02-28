const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Database connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/symptriage', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  family: 4
})
  .then(() => console.log('MongoDB Connected...'))
  .catch(err => console.log('MongoDB connection error:', err));

// Routes
app.use('/auth', require('./routes/auth'));
app.use('/symptom', require('./routes/symptom'));
app.use('/doctor', require('./routes/doctor'));
app.use('/appointment', require('./routes/appointment'));

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error', details: err.message });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Symptriage Backend API running on port ${PORT}`);
});
