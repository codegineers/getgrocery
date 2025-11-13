const winston = require('winston');
var mail = require('winston-mail').Mail;
const fs = require('fs');
const logDir = 'log';

// Create the log directory if it does not exist
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir);
}

const tsFormat = () => (new Date()).toLocaleTimeString();
const logger = new (winston.Logger)({
  transports: [
    new (winston.transports.Console)({
      timestamp: tsFormat,
      colorize: true,
      level: 'info',
      handleExceptions: true,
      humanReadableUnhandledException: true,
      prettyPrint: true
    }),
    new (require('winston-daily-rotate-file'))({
      filename: `${logDir}/-results.log`,
      timestamp: tsFormat,
      datePattern: 'yyyy-MM-dd',
      prepend: true,
      maxDays: 14,
      level: "info"
    })
  ],
  exceptionHandlers: [
    new (require('winston-daily-rotate-file'))({
      filename: `${logDir}/-exceptions.log`,
      timestamp: tsFormat,
      datePattern: 'yyyy-MM-dd',
      prepend: true,
      maxDays: 14
    }),
    new winston.transports.Mail({
      to:'khurramj2@gmail.com,saudpunjwani101@gmail.com',
      from:'codegineers@gmail.com',
      subject: 'uncaughtException Report',
      host:'smtp.gmail.com',
      username:'gmailAddress',
      password:'password',
      ssl: true
    })
  ]
});

class Logger {

  info(file, message, args = null){
    logger.log('info', file + '|' + message, args);
  }

  debug(file, message, args = null){
    logger.log('debug', file + '|' + message, args);
  }

  verbose(file, message, args = null){
    logger.log('verbose', file + '|' + message, args);
  }

}

export default Logger;
