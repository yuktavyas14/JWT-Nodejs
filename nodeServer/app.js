require('dotenv').config();
const express = require("express");
const path = require("path");
const app = express();

const { keycloak, memoryStore } = require('./keycloak-config');



app.use(express.json());

app.use(
  require('express-session')({
    secret: 'some-secret',
    resave: false,
    saveUninitialized: true,
    store: memoryStore,
  })
);

app.use(keycloak.middleware());

// app.get('/', (req, res) => res.send('✅ Public Route'));

app.get('/protected', keycloak.protect(), (req, res) => {
  res.send('🔒 You are authenticated!');
});

app.get('/admin', keycloak.protect('realm:admin'), (req, res) => {
  res.send('🔐 Admin Access Granted!');
});
app.get('/manager', keycloak.protect('realm:manager'), (req, res) => {
  res.send('🔐 Manager Access Granted!');
});
// Serve HTML from public/
app.use(express.static(path.join(__dirname, 'public')));

// Catch crashes
process.on('uncaughtException', (err) => {
  console.error("Uncaught Exception:", err);
});
process.on('unhandledRejection', (reason) => {
  console.error("Unhandled Rejection:", reason);
});

// API Routes
app.use('/api/auth', require("./routes/auth"));       
app.use('/api', require("./routes/protected")); 
console.log("JWT Secret:", process.env.JWT_SECRET);

app.listen(3000, () => console.log('✅ Server running on http://localhost:3000'));
