const models = require('../../../models/index');
const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
import pubsub from '../../subscriptions/pubsub';
import logger from '../../../helpers/logger'
const log = new logger();

import fromGlobalToId from '../../common/fromGlobalToId';
import Shop from '../../../helpers/shop';
const shop = new Shop();

passport.serializeUser(function(user, done) {
  if(user) {
    done(null, user);
  }
  return
});

passport.deserializeUser(function(user, done) {
  done(null, user);
});


class Authentication {
  create(input, req) {
    const {name, location, mobile} = input;
    return new Promise((resolve, reject) => {
      models.Shop.findOrCreate({
        where: {
          name: name,
          location:location,
          mobile: mobile
        },
        defaults: {name: name,location:location,mobile:mobile}
      })
      .spread((oldShop, newShop)=>{
        const shop = oldShop.get({plain:true});
        if(newShop) {
            req.logIn(shop, (err) => {
              log.info("Authentication", "spread", "new shop has logged in");
              log.info("Authentication", "error", err);
              resolve(shop);
            })
          } else {
            req.logIn(shop, (err)=>{
              log.info("Authentication", "spread", "existing shop has logged in");
              log.info("Authentication", "error", err);
              resolve(shop);
            })
          }
      })
    })
  }

  login(input, req) {
    log.info("Authentication", "login", input);

    let {mobile, password} = input;
    const email = mobile;

    return new Promise((resolve, reject) => {
      passport.authenticate('local', (err, user) => {
        if(!user) {
          log.info("Authentication", "invalid shop", user);
          reject({message: 'Invalid Shop'})
          return;
        }
        req.login(user.dataValues, (err) => {
          if(err) {
            log.info("Authentication", "login err", err);
          }
          resolve(user)
        });

      })({ body: { email, password } });
     });
  }

  async changeStatus(args) {
    const { status, ShopId } = args;
    let shopId = fromGlobalToId(ShopId);
    await shop.update({id: shopId}, {status:status});
    let oneShop = await shop.getOne({id:shopId});
    this.shopPayload(oneShop);
    return {status};
  }

  shopPayload(oneShop) {
    const payload = {
      shopStatus: {
        node: {
          id: oneShop.id,
          name: oneShop.name,
          location: oneShop.location,
          deliveryTime: oneShop.deliveryTime,
          minOrder: oneShop.minOrder,
          status: oneShop.status,
        }
      }
    }

    pubsub.publish('shopStatus', payload);
  }

  async addNotificationId(oneShop) {
    await shop.update({mobile: oneShop.mobile}, {notificationId:oneShop.notificationId});
  }

}

module.exports = Authentication
