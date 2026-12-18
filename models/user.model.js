const { DataTypes } = require('sequelize'); // types of data
const sequelize = require('../config/db');  // file connection

const User = sequelize.define('User', {
    name: {
        type: DataTypes.STRING,
        allowNull: false,         
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    role: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 'user',
    },
});


module.exports = User;