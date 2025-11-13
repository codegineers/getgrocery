// import {PubSub} from 'graphql-subscriptions';
import { RedisPubSub } from 'graphql-redis-subscriptions';
// const pubsubs = new PubSub();

export default new RedisPubSub({
  connection: {
    host: '127.0.0.1',
    port: '6379',
    retry_stragety: options => Math.max(options.attempt * 100, 3000)
  }
});
