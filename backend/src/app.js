const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const recordRoutes = require('./routes/recordRoutes');
const sampleRoutes = require('./routes/sampleRoutes');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());

// Logs each request in the terminal, so you can see what your app sends, for example
// "GET /entries 200". Tokens and request bodies aren't logged, and neither are the browser's
// OPTIONS checks before each request.
app.use((req, res, next) => {
  if (req.method !== 'OPTIONS') {
    res.on('finish', () => console.log(`${req.method} ${req.originalUrl} ${res.statusCode}`));
  }
  next();
});

app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Gig Economy auth backend is running',
    status: 'ok',
  });
});

app.use('/auth', authRoutes);
app.use('/sample-entries', sampleRoutes);
app.use('/entries', recordRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
