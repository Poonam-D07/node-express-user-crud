const { Sequelize } = require('sequelize');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: process.env.DB_STORAGE  || './database.sqlite',
});

// check karne ke liye ki connection bana ya nahi
sequelize.authenticate()
  .then(() => console.log('Database connected'))
  .catch(err => console.log('Database error:', err));

module.exports = sequelize;