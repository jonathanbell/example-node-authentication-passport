const fs = require('fs');
const path = require('path');

const Sequelize = require('sequelize');
const dbConfig = require('../../config/database');
const sequelize = new Sequelize(null, null, null, dbConfig);
const db = {};

fs.readdirSync(__dirname)
  // Filter for all of our model files then loop and import them into Sequelize
  .filter((file) => {
    return file.indexOf('.') !== 0 && file !== 'index.js';
  })
  .forEach((file) => {
    const model = require(path.join(__dirname, file))(
      sequelize,
      Sequelize.DataTypes
    );
    db[model.name] = model;
  });

Object.keys(db).forEach((modelName) => {
  if ('associate' in db[modelName]) {
    db[modelName].associate(db);
  }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;
