const express = require('express');
const mongoose = require('mongoose');
const app = express();

app.use(express.json()); // IMPORTANT for JSON body

mongoose.connect('mongodb://127.0.0.1:27017/rest_demo')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

// 👇 THIS LINE IS THE MOST IMPORTANT
const userRoutes = require('./routes/users');
app.use('/api/users', userRoutes);

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
