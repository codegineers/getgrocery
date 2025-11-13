import express from 'express';
import graphqlHTTPS from 'express-graphql';
import {graphiqlExpress} from 'graphql-server-express';
import passport from 'passport';
import bodyParser from 'body-parser';
import schema from '../GraphQLSchema/schema';
import models from '../models/index';
import { execute, subscribe, OnConnect } from 'graphql';
import { SubscriptionServer } from 'subscriptions-transport-ws';
import logger from '../helpers/logger'
import config from '../config'
import http from 'http';
import https from 'https';
import fs from 'fs';
import compression from 'compression'
import cluster from 'cluster';
import os from 'os';

const numCPUs = os.cpus().length;
import redis from 'redis';
import bluebird from 'bluebird';

const client = redis.createClient();
const log = new logger();
const app = express();
let server = null;

bluebird.promisifyAll(redis.RedisClient.prototype);
bluebird.promisifyAll(redis.Multi.prototype);

app.use(compression());
app.use(passport.initialize());
app.use(passport.session());
app.use(bodyParser.json());
app.set('view cache', true);

if(config.env == "production"){
  var options = {
    key: fs.readFileSync('./sslcert/privkey.pem'),
    cert: fs.readFileSync('./sslcert/fullchain.pem'),
    ca: fs.readFileSync("./sslcert/chain.pem")
  };
  server = https.createServer(options, app);
}
else
  server = http.createServer(app);


const subscriptionServer = SubscriptionServer.create(
  {
    execute,
    subscribe,
    schema,
    onOperation: (message, params, webSocket) => {
      log.info("The client has been subscribed");
      return params;
    },
    onConnect: () => {
      log.info("client connected");
    },
    onDisconnect: () => {
      log.info("client disconnected");
    }
  },
  {
    server,
    path: '/subscriptions'
  },
);

log.info("Index", "subscription server started");

const imgDirectory = __dirname.replace('/lib', '');
app.use(express.static(imgDirectory + '/images', {
  etag: false
}));

log.info("Index", "passport initialised");

app.use('/graphql',
  graphqlHTTPS(req => ({
  schema,
  context: { client, req}
})));

log.info("Index", "graphql started");

app.all('/api/v1/*', function(req, res, next) {
   // CORS headers
   res.header("Access-Control-Allow-Origin", "*"); // restrict it to the required domain
   res.header('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE,OPTIONS');
   // Set custom headers for CORS
   res.header('Access-Control-Allow-Headers', 'Content-type,Accept,X-Access-Token,X-Key');
   if (req.method == 'OPTIONS') {
     res.status(200).end();
   } else {
     next();
   }
});

log.info("Index", "app.all(/*) done");
app.all('/api/v1/shopitems/*', [require('../helpers/validateRequest')]);
log.info("Index", "/api/v1/shopitems/*' done");

app.use('/', require("../routers/routes.js"));

app.get('/policy', function(req, res) {
  res.sendFile('privacy_policy.html',{root:'./images/'});
});

log.info("Index", "/ done");

// app.use(function(req, res, next) {
//   log.info("Index", "Not Found");
//
//   var err = new Error('Not Found');
//   err.status = 404;
//   next(err);
// });

log.info("Index", "app use done");

if (cluster.isMaster) {
  for (var i = 0; i < numCPUs; ++i) {
    	log.info("index", "cpu running " + i); 
	cluster.fork();
  }
} else {
	server.listen(config.port, () => {
 	 log.info("Index", "Groceries running on port " + config.port);
 	 log.info("Index", `subscriptions is now running on ws://localhost:${config.port}/subscriptions'}`);
	});
}
