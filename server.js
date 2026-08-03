const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

// Form ka data read karne ke liye middleware
app.use(bodyParser.urlencoded({ extended: true }));

// Aapki HTML, CSS aur Images (images folder) ko server par load karne ke liye
app.use(express.static(__dirname));

// Jab koi form submit karega to yeh code chalega
app.post('/submit-form', (req, res) => {
    const name = req.body.username;
    const email = req.body.email;

    console.log(`New Lead Received! Name: ${name}, Email: ${email}`);

    // Form submit hone ke baad user ko screen par yeh dikhega
    res.send(`
        <div style="text-align: center; margin-top: 50px; font-family: sans-serif;">
            <h1 style="color: #6366f1;">Thank you, ${name}!</h1>
            <p>Your online learning platform journey starts now. We will contact you at <b>${email}</b>.</p>
            <a href="/">Go Back to Home</a>
        </div>
    `);
});

// Server start karne ke liye
app.listen(PORT, () => {
    console.log("http://localhost:" + PORT);
});
