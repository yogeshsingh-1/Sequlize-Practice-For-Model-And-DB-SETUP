const { Sequelize, DataTypes } = require('sequelize');

const sequelize = new Sequelize('TEST', 'postgres', 'MyGSTCafe@9088', {
    host: 'localhost',
    dialect: 'postgres', logging: true, port: 5432
});
module.exports = { sequelize, DataTypes };