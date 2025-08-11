const express = require('express');
const cors = require('cors');
const aiRoutes = require('./routes/ai.routes');

const app = express();

// Enable JSON parsing
app.use(express.json());

// Enable CORS for your frontend
app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST'],
}));

// Routes
app.use('/ai', aiRoutes);

// Default route
app.get('/', (req, res) => {
    res.send('Hello World!');
});

module.exports = app;
