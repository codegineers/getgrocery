import express from 'express';
import graphqlHTTP from 'express-graphql';
import {graphiqlExpress} from 'graphql-server-express';
import passport from 'passport';
import { createServer } from 'http';
import pubsub from './GraphQLSchema/subscriptions/pubsub';
import session from 'express-session';
import schema from './graphqlSchema/schema';
import models from './models/index';
import { execute, subscribe, OnConnect } from 'graphql';
import { SubscriptionServer } from 'subscriptions-transport-ws';

const PORT = process.env.PORT || 8080;
const app = express();
const server = createServer(app);

const subscriptionServer = SubscriptionServer.create(
  {
    execute,
    subscribe,
    schema,
    onOperation: (message, params, webSocket) => {
      return params;
    },
    onConnect: () => {
      console.log("client connected")
    }
  },
  {
    server,
    path: '/subscriptions'
  },
);

app.use(express.static(__dirname + '/images'));
app.use(session({ secret: 'KiddingggggME???!!!!!' }));
app.use(passport.initialize());
app.use(passport.session());

app.use('/graphql', graphqlHTTP({
  schema,
  graphiql: true
}));

app.use('/graphiql', graphiqlExpress({
  endpointURL: '/graphql',
  subscriptionsEndpoint: `ws://127.0.0.1:8080/subscriptions`
}));

server.listen(PORT, ()=> {
  console.log("Groceries running on port " + PORT)
  console.log(
    `subscriptions is now running on ws://localhost:${PORT}/subscriptions'}`
  );
});
