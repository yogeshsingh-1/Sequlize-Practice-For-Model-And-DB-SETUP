const { sequelize, DataTypes } = require("../database/connection");

try {
    sequelize.authenticate().then(() => {
        console.log('Connection has been established successfully.')
    }).catch(() => { })
        ;
} catch (error) {
    console.error('Unable to connect to the database:', error);
}
// Create db instance for handling models
const db = {};

// Add sequelize instance
db.sequelize = sequelize;

// Initialize models container
db.models = {};    // ye object isi liye kyuki hum iske andar multiple model rkhege

// Add models (passing sequelize + DataTypes)
db.models.Master = require("./master")(sequelize, DataTypes);
db.models.Tenant = require("./tenant")(sequelize, DataTypes);

// in db.sequelize have sequelize instance that why we call db.sequelize.sync()

db.sequelize.sync({ alter: true }).then(() => { }).catch(e => { });
module.exports = db;