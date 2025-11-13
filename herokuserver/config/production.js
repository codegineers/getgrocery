let config = {};

config.env = 'production';
config.port = process.env.PORT || 8080
config.database = {
  url: process.env.DATABASE_URL,
  ssl: true
};
config.jwt = {
  secret: 'punjwani.super.secret.shhh',
  tokenExpiryDays: 1
};
module.exports = config;
