const express = require('express');
const cors = require('cors');

const app = express();

// Local Module 
const notFound = require('./middlewares/notFound');
const globalErrorHandler = require('./middlewares/globalErrorHandler');
const userRoutes = require('./routers/userRoutes');

// Cors
app.use(cors());

// Middleware for parse form and json Data
app.use(express.urlencoded({extended: true}));
app.use(express.json());

// Middleware for static file
app.use(express.static('public'));


// Users Routes
app.use('/api/users', userRoutes);

// Home Route
app.get('/', (req, res) => {
    res.status(200).sendFile(__dirname + '/views/index.html')
});

// 404 and Global Error Handler Middleware
app.use(notFound);
app.use(globalErrorHandler);


module.exports = app;