let jwt = require('jwt-simple');
import models from '../models/index';
import logger from './logger';
const log = new logger();
import config from '../config';

class Auth {
  login(req, res) {
    log.info("Auth", "login");
    log.info("Auth", "login", req.body);

    var apiKey = req.body.apiKey || '';
    var shopId = req.body.shopId || '';

    if (apiKey == '' || shopId == '') {
      log.info("Auth", "login", "api key not specified");
      res.status(401);
      res.json({
        "status": 401,
        "message": "api key not specified"
      });
      return;
    }

    this.verify(apiKey, shopId)
      .then(shop => {
        log.info("Auth", "login", shop);

        if(!shop)
          this.reject(res);
        else
          res.json(this.genToken(shop));
      })
      .catch(ex => {
        this.reject(res)
      });
  }

  reject(res){
    log.info("Auth", "reject");

    res.status(401);
    res.json({
      "status": 401,
      "message": "Invalid api key"
    });
  }

  async verify(apiKey, shopId) {
    log.info("Auth", "verify", apiKey);

    let shop = await models.Shop.findOne({
      where: {
        id: shopId,
        apiKey: apiKey
      },
      raw: true
    });

    return shop;
  }

  async validate(apiKey) {
    log.info("Auth", "validate", apiKey);

    let shop = await models.Shop.findOne({
      where: {
        apiKey: apiKey
      },
      raw: true
    });

    return shop;
  }

  genToken(user) {
    log.info("Auth", "genToken", user);

    var expires = this.expiresIn(config.jwt.tokenExpiryDays); //days
    var token = jwt.encode({
      exp: expires
    }, config.jwt.secret);

    return {
      token: token,
      expiry: expires
    };
  }

  expiresIn(numDays) {
    log.info("Auth", "expiresIn", numDays);

    var date = new Date();
    return new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate()+numDays);
  }
}

export default Auth;
