const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const authRoutes = require('./routes/authRoutes'); // 1. Import the routes
const transactionRoutes = require('./routes/transactionRoutes');

dotenv.config();
const app = express();

// 2. Middlewares (Must come before routes)
app.use(express.json());
app.use(cors());

// 3. Routes (Place it here!)
app.use('/api/auth', authRoutes); 
app.use('/api/transactions', transactionRoutes);

app.get('/', (req, res) => {
  res.send('Expense Tracker API is running...');
});

// 4. Database Connection & Server Start
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log(' MongoDB Connected');
    app.listen(PORT, () => console.log(` Server running on port ${PORT}`));
  })
  .catch(err => console.log(' DB Connection Error:', err));