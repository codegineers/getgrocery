"use strict";
const winston = require('winston');
import logger from '../helpers/logger'
const log = new logger();
import fs from "fs";
import path from "path";
import Sequelize from 'sequelize';
import config from '../config'

log.info("Models", "connection strings loaded");

const sequelize = new Sequelize(
  config.database.url, {
  dialectOptions: {
    ssl: config.database.ssl
  },
  logging: winston.debug
});
const db = {};

log.info("Models", "sequelize initialised");

fs
  .readdirSync(__dirname)
  .filter(function(file) {
    return (file.indexOf(".") !== 0) && (file !== "index.js");
  })
  .forEach(function(file) {
    var model = sequelize.import(path.join(__dirname, file));
    db[model.name] = model;
  });

log.info("Models", "fs initialised");

Object.keys(db).forEach(function(modelName) {
  if ("associate" in db[modelName]) {
    db[modelName].associate(db);
  }
})

log.info("Models", "object keys initialised");

db.sequelize = sequelize;
db.Sequelize = Sequelize;
db.sequelize.sync();

log.info("Models", "database connected");

module.exports = db;
