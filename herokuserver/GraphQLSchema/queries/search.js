import models from '../../models/index';
import {
  GraphQLInt,
  GraphQLString,
  GraphQLID
} from 'graphql';

import ItemType from '../types/Item/item';
import getCache from '../common/getCache';
import Search from './resolvers/search';
import logger from '../../helpers/logger'

const log = new logger();
const search = new Search();

export default {
  name: "searchItems",
  type: ItemType,
  args: {
    searchQuery: {type: GraphQLString},
    ShopId: {type: GraphQLID}
  },
  async resolve(parentValue, args, {client}) {
    let checkCache = await getCache(client, args.searchQuery);
    if(checkCache) {
      log.info("sending cached items", "query");
      return JSON.parse(checkCache);
    }

    log.info("searching new item", "query");
    let searchedItems = await search.searchItems(args.searchQuery, args.ShopId);
    client.set(args.searchQuery, JSON.stringify(searchedItems));
    client.expire(args.searchQuery, 3600);
    return searchedItems;
  }
}
