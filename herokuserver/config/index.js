import logger from '../helpers/logger'
const log = new logger();
let env = process.env.NODE_ENV || 'development';
let cfg = require('./'+env);

log.info("config","env", env);

module.exports = cfg;
