const express = require('express');
const app = express();
const cors = require('cors');
const routes = require('./src/routes/routes.js');

app.use(express.json());
app.use('/api/v1/blog', routes)

module.exports = app;