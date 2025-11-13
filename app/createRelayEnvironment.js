const {
  Environment,
  Network,
  RecordSource,
  Store,
  QueryResponseCache
} = require('relay-runtime');

import RelayQueryResponseCache from 'relay-runtime/lib/RelayQueryResponseCache.js';

import {SubscriptionClient} from 'subscriptions-transport-ws';
import address from './ipconfig';
const subscriptionClient = new SubscriptionClient(`wss://${address}/subscriptions`, {reconnect:true});
const cache = new QueryResponseCache({size: 100, ttl: 100000});

function fetchQuery(
  operation,
  variables,
  cacheConfig
) {
  const isMutation = operation.query.operation === 'mutation';
  const queryId = operation.name
  const cachedData = cache.get(queryId, variables);
  const forceLoad = cacheConfig && cacheConfig.force

  if (!forceLoad && cachedData) {
    return cachedData;
  }

  if (forceLoad) {
    cache.clear()
  }

  return fetch('https://'+address+'/graphql', {
    method: 'POST',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      'credentials': 'same-origin',
      // 'Content-Encoding': 'gzip'
    },
    body: JSON.stringify({
      query: operation.text,
      variables,
    }),
  }).then(response => {
    const data = response.json();
    cache.set(queryId, variables, data);

    return data
  })
}

const setupSubscriptions = (config, variables, cacheConfig, observer) => {
  const query = config.text;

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
