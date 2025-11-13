const models = require('../../../models/index');
const passport = require('passport');
import bcrypt from 'bcrypt';
const LocalStrategy = require('passport-local').Strategy;
import logger from '../../../helpers/logger'
const log = new logger();

passport.serializeUser(function(user, done) {
  log.info("UserAuthentication","serializeUser");
  if(user) {
    done(null, user);
  }
  return
});

passport.deserializeUser(function(user, done) {
  log.info("UserAuthentication","deserializeUser");

  done(null, user);
});

passport.use(new LocalStrategy({ usernameField: 'email' }, (email, password, done) => {
  models.User.findOne({where: {email:email}})
  .then(user=>{
    if(user) {
      return done(null, user)
    }
    models.Shop.findOne({where: {mobile:email, password:password}})
    .then(shop=>{
      if(shop && password) {
        return done(null, shop)
      }
      return done(null, false, 'invalid credentials')
    })
  })
}));

class UserAuthentication {
  createUser(input, req) {
    log.info("UserAuthentication","createUser");

    const {email, password, mobile} = input;
    const saltRounds = 7;
    return new Promise((resolve, reject) => {
      models.User.findOrCreate({
        where: {
          email: email,
        },
        defaults: {email:email,password: bcrypt.hashSync(password,saltRounds),mobile:mobile}
      })
      .spread((oldUser, newUser)=>{
        const user = oldUser.get({plain:true});
        log.info("UserAuthentication","createUser", user);

        if(newUser) {
            req.logIn(user, (err) => {
              log.info("UserAuthentication","createUser", "User has logged in");
              resolve(user);
            })
          } else {
            log.info("UserAuthentication","createUser", "user exists");
            reject("User exists")
          }
      })
    })
  }

  async createDemoUser(input) {
    let newUser = await models.User.create();
    return newUser;
  }

  async setNotificationId(input) {
    await models.User.update({notificationId:input.notificationId},
    {
      where: {id: input.UserId}
    });
  }

  login(input, req) {
    log.info("UserAuthentication","login");

    const {email, password} = input;
    return new Promise((resolve, reject) => {
      passport.authenticate('local', (err, user) => {
        if (!user) { reject({message: 'Invalid User'}) }
        req.login(user.dataValues, (err) => {
          if(err) {
            log.info("UserAuthentication","login error", err);
          }
          resolve(user)
        });

      })({ body: { email, password } });
     });
  }

}

module.exports = UserAuthentication;
