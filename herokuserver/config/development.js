let config = {};

config.env = 'development';
config.port = process.env.PORT || 8080;
config.database = {
  url: process.env.DATABASE_URL,
  ssl: false
};
config.jwt = {
  secret: 'punjwani.super.secret.shhh',
  tokenExpiryDays: 1
};
module.exports = config;
