const {
  Environment,
  Network,
  RecordSource,
  Store,
} = require('relay-runtime');

import {SubscriptionClient} from 'subscriptions-transport-ws';

function fetchQuery(
  operation,
  variables,
  cacheConfig,
  uploadables,
) {
  return fetch('http://192.168.10.8:8080/graphql', {
    method: 'POST',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      'credentials': 'same-origin'
    },
    body: JSON.stringify({
      query: operation.text,
      variables,
    }),
  }).then(response => {
    return response.json();
  });
}

const setupSubscriptions = (config, variables, cacheConfig, observer) => {
  const query = config.text;
  const subscriptionClient = new SubscriptionClient(`ws://192.168.10.8:8080/subscriptions`, {reconnect:true});
  return subscriptionClient.request({query, variables}, (err, result) => {
    observer.onNext(data:result)
  })
}

const network = Network.create(fetchQuery, setupSubscriptions);
const handlerProvider = null;
const source = new RecordSource();
const store = new Store(source);

export default new Environment({
  handlerProvider,
  network,
  store,
});
