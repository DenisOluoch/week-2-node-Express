require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// 1. Custom Logging Middleware
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
    next();
});

// 2. JSON Parsing Middleware
app.use(express.json());

// 3. Serve Static HTML at /
// Note: This automatically serves public/index.html when hitting GET /
app.use(express.static(path.join(__dirname, 'public')));

// Fallback GET / route in case static serving is bypassed
app.get('/', (req, res) => {
    res.send("My Week 2 API!");
});

// 4. POST /user -> Accepts { name, email }, includes 400 error handling
app.post('/user', (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ 
            error: "Bad Request: 'name' and 'email' are required." 
        });
    }

    res.send(`Hello, ${name}!`);
});

// 5. GET /user/:id -> Returns user profile ID
app.get('/user/:id', (req, res) => {
    const { id } = req.params;
    res.send(`User ${id} profile`);
});

// 6. Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});