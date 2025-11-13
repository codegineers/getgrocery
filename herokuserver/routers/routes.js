import ShopItem from './resolvers/shopItem';
const shopItem = new ShopItem();
import ShopItemsBulk from './resolvers/shopItemsBulk';
const shopItemsBulk = new ShopItemsBulk();
import express from 'express';
const router = express.Router();
import Auth from '../helpers/auth.js';
let auth = new Auth();
import logger from '../helpers/logger'
const log = new logger();

router.post('/api/v1/login', function(req, res){
  log.info("routes","/api/v1/login")
  auth.login(req, res);
});

router.post('/api/v1/shopitems/sync', function(req, res){
  log.info("routes","/api/v1/shopitems/sync")
  shopItem.checkItem(req,res);
});

router.post('/api/v1/shopitems/bulksync', function(req, res){
  log.info("routes","/api/v1/shopitems/bulksync")
  shopItemsBulk.checkItem(req,res);
});

module.exports = router;
