"use strict";

import fs from "fs";
import path from "path";
import Sequelize from 'sequelize'
const sequelize = new Sequelize(
  "postgresql://postgres:p@ssw0rd!@localhost/groceries",{
  logging: null
});
const db = {};

fs
  .readdirSync(__dirname)
  .filter(function(file) {
    return (file.indexOf(".") !== 0) && (file !== "index.js");
  })
  .forEach(function(file) {
    var model = sequelize.import(path.join(__dirname, file));
    db[model.name] = model;
  });

Object.keys(db).forEach(function(modelName) {
  if ("associate" in db[modelName]) {
    db[modelName].associate(db);
  }
})

db.sequelize = sequelize;
db.Sequelize = Sequelize;
db.sequelize.sync()
console.log("database connected")

module.exports = db;
