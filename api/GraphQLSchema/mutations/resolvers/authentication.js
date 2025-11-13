const models = require('../../../models/index');
const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;

passport.serializeUser(function(user, done) {
  if(user) {
    done(null, user);
  }

  return
});

passport.deserializeUser(function(shop, done) {
  done(null, shop);
});

passport.use(new LocalStrategy({ usernameField: 'email' }, (name, mobile, done) => {
  console.log("passporting");
  models.Shop.findOne({where: {name:name}})
  .then(shop=>{
    console.log(shop)
    if(shop && mobile) {
      return done(null, shop)
    }

    return done(null, false, 'invalid credentials')
  })
}));

class Authentication {
  create(input, req) {
    const {name, location, mobile} = input;
    return new Promise((resolve, reject) => {
      models.Shop.findOrCreate({
        where: {
          name: name,
          location:location
        },
        defaults: {name: name,location:location,mobile:mobile}
      })
      .spread((oldShop, newShop)=>{
        const shop = oldShop.get({plain:true});
        if(newShop) {
            req.logIn(shop, (err) => {
              console.log("shop has logged in");
              resolve(shop);
            })
          } else {
            reject("Shop exists")
          }
      })
    })
  }

  login(input, req) {
    const {name, location, mobile} = input;
    const email = name;
    const password = mobile;
    return new Promise((resolve, reject) => {
      passport.authenticate('local', (err, user) => {
        if (!user) { reject({message: 'Invalid Shop'}) }

        req.login(user.dataValues, (err) => {
          if(err) {console.log(err)}
          resolve(user)
        });

      })({ body: { email, password } });
     });
  }

}

module.exports = Authentication
