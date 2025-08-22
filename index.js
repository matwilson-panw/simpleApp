const express = require('express');
const session = require('express-session');
const app = express();
const port = 3000;

// Use the vulnerable express-session middleware
app.use(session({
  secret: 'my-secret-key',
  resave: false,
  saveUninitialized: true
}));

app.get('/', (req, res) => {
  // A simple page to show the app is running
  res.send(' Vulnerable CI/CD Demo App Hello, World! This app is running. Your pipeline should find a vulnerability here.');
});

app.listen(port, () => {
  console.log(`Demo app listening at http://localhost:${port}`);
});