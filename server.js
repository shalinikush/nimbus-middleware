// server.js
const express = require('express');
const app = express();
const port = 3000;

// Import routes from index.js
const routes = require('./index');

// Use routes
app.use('/', routes);

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
