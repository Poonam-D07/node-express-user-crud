
require('dotenv').config();

const express = require('express');
const sequelize = require('./config/db');              // File 1
const userRoutes = require('./routes/user.routes');    // File 4
const logger = require('./middleweres/logger.middleware');
const { notFound, errorHandler } = require('./middleweres/errorHandler.middleware')
const app = express();
// const PORT = 3000;
const PORT = process.env.PORT || 3000;

app.use(express.json());           // JSON body padhne ke liye
app.use(logger);
app.use('/users', userRoutes);     // /users wali requests routes mein jayengi
app.use(notFound);
app.use(errorHandler);


sequelize.sync()                   // tables ready karo, phir server start
  .then(() => {
    app.listen(PORT, () => console.log(`Server: http://localhost:${PORT}`));
  })
  .catch(err => console.log('Database error:', err));