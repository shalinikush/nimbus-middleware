const express = require('express');
const router = express.Router();

// Middleware for /protected route
function authMiddleware(req, res, next) {
  if (req.query.key === 'secret') {
    next(); // allow access
  } else {
    res.status(401).send(`
      <h1>Not authorized</h1>
      <p>Go back to <a href="/">Home</a></p>
    `);
  }
}

// Root route with clickable links
router.get('/', (req, res) => {
  res.send(`
    <h1>Welcome to Nimbus Middleware Example!</h1>
    <p>Visit <a href="/public">Public Route</a> or 
    <a href="/protected?key=secret">Protected Route</a></p>
  `);
});

// Public route
router.get('/public', (req, res) => {
  res.send(`
    <h2>This is a public route</h2>
    <p>Anyone can access this.</p>
    <p><a href="/">Go back to Home</a></p>
  `);
});

// Protected route
router.get('/protected', authMiddleware, (req, res) => {
  res.send(`
    <h2>This is a protected route</h2>
    <p>You have access!</p>
    <p><a href="/">Go back to Home</a></p>
  `);
});

module.exports = router;
