const dotenv = require('dotenv').config({ path: '../.env' });
const express = require('express');
const cors = require('cors');

const userRoutes = require('./v1.0.0/routes/userRoutes');
const incidentRoutes = require('./v1.0.0/routes/incidentRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/v1', userRoutes);
app.use('/api/v1', incidentRoutes);

// Start the server
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});

module.exports = app;