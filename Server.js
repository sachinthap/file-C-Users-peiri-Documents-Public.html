const express = require('express');
const app = express();
const PORT = 3001;

// Middleware to read form data
app.use(express.urlencoded({ extended: true }));

// GET route → Show form
app.get('/', (req, res) => {
    res.send(`
        <h1>Welcome</h1>
        <form action="/submit" method="POST">
            <input type="text" name="username" placeholder="Enter your name" required />
            <button type="submit">Get Greeting</button>
        </form>
    `);
});

// POST route → Receive name and redirect
app.post('/submit', (req, res) => {
    const name = req.body.username;

    // Redirect to GET route with query parameter
    res.redirect(`/greet?name=${name}`);
});

// GET route → Display greeting
app.get('/greet', (req, res) => {
    const name = req.query.name;

    res.send(`
        <h1>Hello, ${name} 👋</h1>
        <a href="/">Go Back</a>
    `);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});